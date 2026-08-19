// A predictable, typed error we can throw from anywhere in the app and
// catch once in the global error handler middleware.
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly details?: unknown;

  constructor(message: string, statusCode = 400, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }

  static badRequest(message: string, details?: unknown) {
    return new AppError(message, 400, details);
  }

  static unauthorized(message = 'Não autorizado.') {
    return new AppError(message, 401);
  }

  static forbidden(message = 'Acesso negado.') {
    return new AppError(message, 403);
  }

  static notFound(message = 'Recurso não encontrado.') {
    return new AppError(message, 404);
  }

  static conflict(message: string) {
    return new AppError(message, 409);
  }
}
