import { auth } from "@/auth";
import type { ExtendedSession } from "@/shared/types/auth";

export async function getServerAuthSession(): Promise<ExtendedSession | null> {
  const session = await auth();
  if (!session?.user) return null;
  return session as unknown as ExtendedSession;
}
