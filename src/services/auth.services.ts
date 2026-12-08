import { LoginSchemaType, RegisterSchemaType } from "@/lib/schemas/auth.schemas";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

console.log(baseUrl);

export  async function SignupUser(formdata : RegisterSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/signup` , {
    method:"Post" , 
    body:JSON.stringify(formdata),
    headers:{
        "content-type":"application/json"
    }
  });
  const data = await response.json();
  return data;
}

export  async function SigninUser(formdata : LoginSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/signin` , {
    method:"Post" , 
    body:JSON.stringify(formdata),
    headers:{
        "content-type":"application/json"
    }
  });
  const data = await response.json();
  return data;
}