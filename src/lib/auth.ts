import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getOurToken (){

    const token = (await cookies()).get("next-auth.session-token")?.value
    if (!token) {
        throw new Error("please login to add product To your cart")
    }
   const decodeToken = await decode({token:token , secret:process.env.AUTH_SECRET !})
    // console.log(decodeToken.token);

    const apiToken = decodeToken?.token;
    if (typeof apiToken !== "string") {
        throw new Error("Authentication token is missing");
    }

    return apiToken;

}