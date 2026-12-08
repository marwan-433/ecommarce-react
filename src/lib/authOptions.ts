import { SigninUser } from "@/services/auth.services";
import { error } from "console";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions :NextAuthOptions = {
  providers:[
    Credentials({
      name:"Credentials",
      credentials:{
        email: { label:"email" , type:"email" },
        password : { label:"password" , type:"password"}
      },
      authorize: async (credentials)=>{
        if (!credentials?.email || !credentials.password) {
            return null
        }
        const response = await SigninUser({
          email:credentials?.email,
          password:credentials?.password
        })
      if (response.message =="success") {
        return response
        
        
      }else{
        throw new Error(response.message)
      }


        return null
      }
    })
  ],
  pages:{
    signIn:"/login"
  },
  callbacks:{
    jwt({token , user}){

     if(user){
       token.user = user.user;
       token.token = user.token;
     }
      return token
    },
    session({session , token}){

     if (token) {
      session.user=token.user;
      
     }


      return session
    }
  }
}
// const token {
//   user:{name ,role , email}
//   token:
// }