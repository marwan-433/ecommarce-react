import NextAuth from "next-auth"

declare module "next-auth" {
 interface UserData{
     name:string ;
     email:string ; 
      role:string;
   }
   interface User{
     user:UserData,
     token:string
   }
 
  }

  

declare module "next-auth/jwt" {
  
  interface JWT {
   user:UserData,
  }
}
