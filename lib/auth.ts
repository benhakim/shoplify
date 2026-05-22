import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";  


export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                identifier: { label: "Email or Username", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
              if (! credentials?.identifier || !credentials?.password) {
                throw new Error("Missing credentials");
              }
              try {
              await connectDB();
              const user =
              ( await User.findOne({ email: credentials.identifier })) ||
              ( await User.findOne({ username: credentials.identifier }));
              if(!user){
                throw new Error("Invalid credentials");
              }
              const isValid = await bcrypt.compare(credentials.password, user.password);
                if(!isValid){
                throw new Error("Invalid credentials");
              }
              return {
                id: user._id.toString(),
                email: user.email,
                username: user.username,
                role: user.role,    
              };
            } catch (error) {
                console.log(error);
                return null;
            }   
        }
    }),
],
callbacks: {
    async jwt({ token, user }) {
        if(user){
            token.id = user.id;
            if("email" in user ){
                token.email = user.email;   
            }
            if("username" in user ){
                token.username = user.username;
            }
            if("role" in user ){
                token.role = user.role;
            }
        }
        return token;
    },
    async session({ session, token }) {
     if(session.user    ){
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.username = token.username;
        session.user.role = token.role;
     }
        return session;
    },
},
pages: {
    signIn: "/login", 
    error: "/login-error",    
},
session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
},
secret: process.env.NEXTAUTH_SECRET,    
};
    
    
            