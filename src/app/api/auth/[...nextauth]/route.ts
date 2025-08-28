import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import User from "@/lib/models/User";
import dbConnect from "@/lib/db";
// import { signOut } from "next-auth/react";

export const authOptions: any = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any) {
        await dbConnect();
        try {
          const user = await User.findOne({ email: credentials.email });
          if (user) {
            const isPasswordCorrect = await bcrypt.compare(
              credentials.password,
              user.password
            );
            if (isPasswordCorrect) {
              return user;
            }
          }
        } catch (err: any) {
          throw new Error(err);
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
  pages: {
    signIn: "/login",
    signOut: "/login",
  },
};

export const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import bcrypt from "bcryptjs";
// import User from "@/lib/models/User";
// import dbConnect from "@/lib/db";

// export const authOptions: any = {
//   providers: [
//     CredentialsProvider({
//       id: "credentials",
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials: any) {
//         await dbConnect();
//         try {
//           const user = await User.findOne({ email: credentials.email });
//           if (user) {
//             const isPasswordCorrect = await bcrypt.compare(
//               credentials.password,
//               user.password
//             );
//             if (isPasswordCorrect) {
//               return {
//                 id: user._id.toString(),
//                 email: user.email,
//                 name: user.name,
//               }; // Return a simplified user object
//             }
//           }
//           return null; // Return null if the user is not found or password is incorrect
//         } catch (err: any) {
//           throw new Error(err);
//         }
//       },
//     }),
//   ],
//   session: {
//     strategy: "jwt",
//     maxAge: 60 * 60 * 24 * 7, // 1 week
//   },
//   jwt: {
//     secret: process.env.NEXTAUTH_SECRET,
//     encryption: true, // Enable encryption
//   },
//   callbacks: {
//     async jwt({ token, user }:any) {
//       // If it's the first time signing in, add user info to the token
//       if (user) {
//         token.id = user.id;
//         token.email = user.email;
//         token.name = user.name;
//       }

//       // console.log(">>>", token);

//       return token;
//     },
//     async session({ session, token }:any) {
//       session.user = {
//         id: token.id,
//         email: token.email,
//         name: token.name,
//       };
//       return session;
//     },
//   },
//   cookies: {
//     sessionToken: {
//       name: `next-auth.session-token`,
//       options: {
//         httpOnly: true,
//         sameSite: "lax",
//         path: "/",
//         secure: process.env.NODE_ENV === "production", // Use secure cookies in production
//       },
//     },
//   },
//   pages: {
//     signIn: "/login",
//     signOut: "/login",
//   },
//   debug: process.env.NODE_ENV === "development",
// };

// export const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };
