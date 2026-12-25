import axios from "axios";
import type { loginType, RegisterType } from "../Schema/auth-schema";

const BASE_URL = import.meta.env.VITE_API_URL
// Register-data
export async function registerApi(formData: RegisterType){
    const {data} = await axios.post(`${BASE_URL}/users/signup`, formData )
    return data;
}

//Login-data
export async function loginApi(formData: loginType){
    const {data} = await axios.post(`${BASE_URL}/users/signin`, formData )
    return data;
}
console.log("BASE URL:", BASE_URL);
console.log("LOGIN URL:", `${BASE_URL}/users/signin`);