import axios from "axios"
const BASE_URL = import.meta.env.VITE_API_URL;


export async function getFollow() {
    const {data} = await axios.get(`${BASE_URL}/users/suggestions?limit=10`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}

export async function FollowUser(userId: string) {
    const {data} = await axios.put(`${BASE_URL}/users/${userId}/follow`,null,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}