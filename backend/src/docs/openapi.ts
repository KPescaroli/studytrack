// Hand-written OpenAPI 3.0 document served at /api/docs via swagger-ui-express.
// Kept as a single object (instead of swagger-jsdoc comment scanning) so the
// contract is explicit and easy to review in one place.

const errorResponse = {
  type: 'object',
  properties: {
    success: { type: 'boolean', example: false },
    message: { type: 'string' },
  },
};

const paginationMeta = {
  type: 'object',
  properties: {
    total: { type: 'integer' },
    page: { type: 'integer' },
    limit: { type: 'integer' },
    totalPages: { type: 'integer' },
  },
};

export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'StudyTrack API',
    version: '1.0.0',
    description:
      'API REST do StudyTrack — organização de estudos e acompanhamento da evolução acadêmica. ' +
      'Todas as rotas privadas exigem um Bearer token JWT obtido em /auth/login ou /auth/register.',
  },
  servers: [{ url: '/api', description: 'Servidor local' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      Error: errorResponse,
      PaginationMeta: paginationMeta,
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          theme: { type: 'string', enum: ['light', 'dark', 'system'] },
          createdAt: { type: 'string', format: 'date-time' },
        },
      },
      Subject: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          description: { type: 'string', nullable: true },
          professor: { type: 'string', nullable: true },
          color: { type: 'string', example: '#0F766E' },
          stats: {
            type: 'object',
            properties: {
              totalTasks: { type: 'integer' },
              completedTasks: { type: 'integer' },
              progress: { type: 'integer' },
              studiedSeconds: { type: 'integer' },
            },
          },
        },
      },
      Task: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          title: { type: 'string' },
          description: { type: 'string', nullable: true },
          priority: { type: 'string', enum: ['LOW', 'MEDIUM', 'HIGH'] },
          status: { type: 'string', enum: ['PENDING', 'IN_PROGRESS', 'DONE'] },
          dueDate: { type: 'string', format: 'date-time', nullable: true },
          category: { type: 'string', nullable: true },
          isOverdue: { type: 'boolean' },
        },
      },
      StudySession: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          durationSec: { type: 'integer' },
          date: { type: 'string', format: 'date-time' },
          notes: { type: 'string', nullable: true },
        },
      },
      Goal: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          type: { type: 'string', enum: ['HOURS', 'TASKS'] },
          period: { type: 'string', enum: ['WEEKLY', 'MONTHLY'] },
          target: { type: 'integer' },
          progress: {
            type: 'object',
            properties: {
              current: { type: 'integer' },
              target: { type: 'integer' },
              remaining: { type: 'integer' },
              percentage: { type: 'integer' },
            },
          },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Cria uma nova conta',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'password', 'confirmPassword'],
                properties: {
                  name: { type: 'string', example: 'Kauã Silva' },
                  email: { type: 'string', example: 'kaua@example.com' },
                  password: { type: 'string', example: 'SenhaForte123' },
                  confirmPassword: { type: 'string', example: 'SenhaForte123' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Conta criada com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: {
                      type: 'object',
                      properties: { user: { $ref: '#/components/schemas/User' }, token: { type: 'string' } },
                    },
                  },
                },
              },
            },
          },
          '409': { description: 'Email já cadastrado', content: { 'application/json': { schema: errorResponse } } },
        },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Autentica um usuário',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: { email: { type: 'string' }, password: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Login realizado com sucesso' },
          '401': { description: 'Credenciais inválidas', content: { 'application/json': { schema: errorResponse } } },
        },
      },
    },
    '/auth/forgot-password': {
      post: {
        tags: ['Auth'],
        summary: 'Solicita a redefinição de senha (resposta genérica, sem revelar se o email existe)',
        security: [],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { type: 'object', required: ['email'], properties: { email: { type: 'string' } } } } },
        },
        responses: { '200': { description: 'Solicitação recebida' } },
      },
    },
    '/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Retorna o usuário autenticado',
        responses: { '200': { description: 'Usuário atual' }, '401': { description: 'Não autenticado' } },
      },
    },
    '/subjects': {
      get: {
        tags: ['Subjects'],
        summary: 'Lista as matérias do usuário',
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'page', in: 'query', schema: { type: 'integer' } },
          { name: 'limit', in: 'query', schema: { type: 'integer' } },
        ],
        responses: { '200': { description: 'Lista de matérias' } },
      },
      post: {
        tags: ['Subjects'],
        summary: 'Cria uma matéria',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Subject' } } },
        },
        responses: { '201': { description: 'Matéria criada' } },
      },
    },
    '/subjects/{id}': {
      get: { tags: ['Subjects'], summary: 'Detalha uma matéria', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'OK' }, '404': { description: 'Não encontrada' } } },
      put: { tags: ['Subjects'], summary: 'Atualiza uma matéria', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Atualizada' } } },
      delete: { tags: ['Subjects'], summary: 'Remove uma matéria', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Removida' } } },
    },
    '/tasks': {
      get: {
        tags: ['Tasks'],
        summary: 'Lista tarefas com filtros e paginação',
        parameters: [
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['PENDING', 'IN_PROGRESS', 'DONE', 'OVERDUE'] } },
          { name: 'priority', in: 'query', schema: { type: 'string', enum: ['LOW', 'MEDIUM', 'HIGH'] } },
          { name: 'subjectId', in: 'query', schema: { type: 'string' } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'dueDate', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'dueDateFrom', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'dueDateTo', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'page', in: 'query', schema: { type: 'integer' } },
          { name: 'limit', in: 'query', schema: { type: 'integer' } },
        ],
        responses: { '200': { description: 'Lista de tarefas' } },
      },
      post: { tags: ['Tasks'], summary: 'Cria uma tarefa', responses: { '201': { description: 'Criada' } } },
    },
    '/tasks/{id}': {
      get: { tags: ['Tasks'], summary: 'Detalha uma tarefa', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'OK' } } },
      put: { tags: ['Tasks'], summary: 'Atualiza uma tarefa', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Atualizada' } } },
      delete: { tags: ['Tasks'], summary: 'Remove uma tarefa', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Removida' } } },
    },
    '/tasks/{id}/complete': {
      patch: { tags: ['Tasks'], summary: 'Marca uma tarefa como concluída', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Concluída' } } },
    },
    '/study-sessions': {
      get: {
        tags: ['Study Sessions'],
        summary: 'Lista sessões de estudo',
        parameters: [
          { name: 'subjectId', in: 'query', schema: { type: 'string' } },
          { name: 'from', in: 'query', schema: { type: 'string', format: 'date' } },
          { name: 'to', in: 'query', schema: { type: 'string', format: 'date' } },
        ],
        responses: { '200': { description: 'Lista de sessões' } },
      },
      post: { tags: ['Study Sessions'], summary: 'Registra uma sessão de estudo', responses: { '201': { description: 'Criada' } } },
    },
    '/study-sessions/{id}': {
      delete: { tags: ['Study Sessions'], summary: 'Remove uma sessão', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Removida' } } },
    },
    '/goals': {
      get: { tags: ['Goals'], summary: 'Lista metas com progresso calculado', responses: { '200': { description: 'Lista de metas' } } },
      post: { tags: ['Goals'], summary: 'Cria uma meta', responses: { '201': { description: 'Criada' } } },
    },
    '/goals/{id}': {
      put: { tags: ['Goals'], summary: 'Atualiza uma meta', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Atualizada' } } },
      delete: { tags: ['Goals'], summary: 'Remove uma meta', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Removida' } } },
    },
    '/dashboard': {
      get: { tags: ['Dashboard'], summary: 'Resumo geral para a tela inicial', responses: { '200': { description: 'Dados do dashboard' } } },
    },
    '/statistics': {
      get: { tags: ['Statistics'], summary: 'Estatísticas detalhadas e séries para gráficos', responses: { '200': { description: 'Dados estatísticos' } } },
    },
  },
};
