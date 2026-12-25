import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

export async function getNotifications() {
    const {data} = await axios.get(`${BASE_URL}/notifications?unread=false&page=1&limit=10`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}
