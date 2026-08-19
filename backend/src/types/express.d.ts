// Augments Express' Request type with the authenticated user attached by
// the `authenticate` middleware.
export interface AuthUser {
  id: string;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export {};
