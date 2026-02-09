import type { ExtendedSession } from "@/shared/types/auth";

export function isAuthenticated(session: ExtendedSession | null): boolean {
  return session !== null && !!session.user?.accessToken;
}
