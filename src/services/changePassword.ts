import axios from 'axios'
const BASE_URL = import.meta.env.VITE_API_URL;

export async function changePassword(password: string, newPassword: string) {
    const {data} = await axios.patch(`${BASE_URL}/users/change-password`,  { password, newPassword },{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}    
