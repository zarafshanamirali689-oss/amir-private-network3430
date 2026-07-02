import { auth } from "./config";
import { UnauthorizedError, ForbiddenError } from "@/lib/errors/http-errors";
import type { Role } from "@/types";

export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    throw new UnauthorizedError();
  }
  return user;
}

export async function requireRole(role: Role) {
  const user = await requireAuth();
  if (user.role !== role) {
    throw new ForbiddenError();
  }
  return user;
}

export async function requireAnyRole(roles: Role[]) {
  const user = await requireAuth();
  if (!roles.includes(user.role as Role)) {
    throw new ForbiddenError();
  }
  return user;
}
