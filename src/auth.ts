import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

const fetchWithRetry: typeof fetch = async (url, init) => {
  const MAX_RETRIES = 3;
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      return await fetch(url, { ...init, signal: AbortSignal.timeout(10000) });
    } catch (error) {
      if (i === MAX_RETRIES - 1) throw error;
      await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
  return fetch(url, init);
};

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
      authorization: {
        params: {
          scope: "read:user repo",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          accessToken: token.accessToken as string,
        },
      };
    },
  },
  pages: {
    signIn: "/login",
  },
  trustHost: true,
  ...(typeof globalThis.fetch !== "undefined" && { fetch: fetchWithRetry }),
});
