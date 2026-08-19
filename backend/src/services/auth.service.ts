import { prisma } from '../lib/prisma';
import { AppError } from '../utils/AppError';
import { comparePassword, hashPassword } from '../utils/password';
import { signAccessToken } from '../utils/jwt';
import { RegisterInput, LoginInput, ChangePasswordInput, UpdateProfileInput } from '../schemas/auth.schema';

function toPublicUser(user: { id: string; name: string; email: string; theme: string; createdAt: Date }) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    theme: user.theme,
    createdAt: user.createdAt,
  };
}

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw AppError.conflict('Este email já está cadastrado.');
  }

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
  });

  const token = signAccessToken({ sub: user.id, email: user.email });

  return { user: toPublicUser(user), token };
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) {
    throw AppError.unauthorized('Email ou senha inválidos.');
  }

  const isValid = await comparePassword(input.password, user.passwordHash);
  if (!isValid) {
    throw AppError.unauthorized('Email ou senha inválidos.');
  }

  const token = signAccessToken({ sub: user.id, email: user.email });

  return { user: toPublicUser(user), token };
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw AppError.notFound('Usuário não encontrado.');
  }
  return toPublicUser(user);
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  if (input.email) {
    const existing = await prisma.user.findFirst({
      where: { email: input.email, NOT: { id: userId } },
    });
    if (existing) {
      throw AppError.conflict('Este email já está em uso por outra conta.');
    }
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: input,
  });

  return toPublicUser(user);
}

export async function changePassword(userId: string, input: ChangePasswordInput) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw AppError.notFound('Usuário não encontrado.');
  }

  const isValid = await comparePassword(input.currentPassword, user.passwordHash);
  if (!isValid) {
    throw AppError.badRequest('Senha atual incorreta.');
  }

  const passwordHash = await hashPassword(input.newPassword);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });

  return { success: true };
}

// Requests a password reset. Always resolves with a generic success message
// regardless of whether the email exists, so the endpoint can't be used to
// enumerate registered accounts. In this project there is no email
// provider configured, so instead of actually sending a message we log a
// notice server-side — the same code path a real provider would plug into.
export async function requestPasswordReset(email: string) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    console.log(
      `[password_reset] Um pedido de redefinição de senha foi feito para ${email}. ` +
        'Nenhum provedor de email está configurado neste projeto de demonstração — ' +
        'em produção, este seria o ponto de integração com um serviço de envio de emails.',
    );
  }

  return {
    message: 'Se este email estiver cadastrado, enviaremos instruções para redefinir a senha.',
  };
}
