import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Adapter } from "next-auth/adapters";
import { prisma } from "@/lib/prisma";

/**
 * Auth.js (NextAuth v5) + Google OAuth.
 * Env: AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, DATABASE_URL.
 * Without Google credentials, providers stay empty so the UI shell still builds.
 */
const googleConfigured =
  Boolean(process.env.AUTH_GOOGLE_ID) &&
  Boolean(process.env.AUTH_GOOGLE_SECRET);

const dbConfigured = Boolean(process.env.DATABASE_URL);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: dbConfigured
    ? (PrismaAdapter(prisma) as Adapter)
    : undefined,
  providers: googleConfigured
    ? [
        Google({
          clientId: process.env.AUTH_GOOGLE_ID!,
          clientSecret: process.env.AUTH_GOOGLE_SECRET!,
          allowDangerousEmailAccountLinking: true,
        }),
      ]
    : [],
  // JWT until Postgres + adapter are always available in every environment.
  session: { strategy: dbConfigured ? "database" : "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = "STUDENT";
      }
      return token;
    },
    async session({ session, user, token }) {
      if (session.user) {
        const id = user?.id ?? token.sub ?? "";
        session.user.id = id;
        if (dbConfigured && id) {
          const dbUser = await prisma.user.findUnique({
            where: { id },
            select: { role: true, certificateName: true },
          });
          session.user.role = dbUser?.role ?? "STUDENT";
          session.user.certificateName = dbUser?.certificateName ?? null;
        } else {
          session.user.role = (token.role as string) ?? "STUDENT";
          session.user.certificateName = null;
        }
      }
      return session;
    },
  },
  trustHost: true,
});
