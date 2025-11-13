import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { getUserByEmail, upsertUser } from "../../../lib/users";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        try {
          await upsertUser({
            id: user.id || token.sub,
            name: user.name,
            email: user.email,
            image: user.image,
          });
        } catch (e) {
          console.error("upsertUser error:", e);
        }

        const persisted = await getUserByEmail(user.email);
        if (persisted && persisted.role) {
          token.role = persisted.role;
        } else {
          token.role = token.role || "user";
        }
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.sub;
      session.user.role = token.role || "user";
      return session;
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) return `${baseUrl}/dashboard`;
      return `${baseUrl}/dashboard`;
    },
  },
  events: {
    async signIn({ user, account, profile }) {
      try {
        await upsertUser({
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        });
      } catch (e) {
        console.error("signIn upsertUser error:", e);
      }
    },
  },
};

export default NextAuth(authOptions);
