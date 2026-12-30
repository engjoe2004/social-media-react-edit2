
import axios from "axios";
import type { RegisterSchemaType } from "../Schema/RegisterSchema";
import type { LoginSchemaType } from "../Schema/LoginSchema";

export async function sendRegisterData(userData:RegisterSchemaType) {
    try{
    let {data} = await axios.post('https://route-posts.routemisr.com/users/signup',userData)
    return data
   }catch(err: any){
    console.log(err.message );
    return err.response.data
    
   }
}

export async function sendLoginData(userData:LoginSchemaType) {
    try{
    let {data} = await axios.post('https://route-posts.routemisr.com/users/signin',userData)
    return data
   }catch(err: any){
    console.log(err.message );
    return err.response.data
    
   }
}