import axios from "axios";


const BASE_URL = import.meta.env.VITE_API_URL;
// ALL_POSTS
export async function getAllPosts() {
    const {data} = await axios.get(`${BASE_URL}/posts`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}
// POST_DETAILS_API
export async function getSinglePost(postId: string) {
    const {data} = await axios.get(`${BASE_URL}/posts/${postId}`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}

// CREATE_POST
export async function CreatePost(formData:FormData) {
    const {data} = await axios.post(`${BASE_URL}/posts`, formData,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}

// UPDATE_POST
export async function UpdatePost(postId: string ,formData:FormData) {
    const {data} = await axios.put(`${BASE_URL}/posts/${postId}`, formData,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}
// DELETE_POST
export async function DeletePost (postId: string) {
    const {data} = await axios.delete(`${BASE_URL}/posts/${postId}`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}


// LIKE_UNLIKE
export async function likePost (postId: string) {
    const {data} = await axios.put(`${BASE_URL}/posts/${postId}/like`,null ,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}
// SHARE_POST
export async function sharePost (postId: string) {
    const {data} = await axios.post(`${BASE_URL}/posts/${postId}/share`,null ,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("userToken")}`
        }
    })   
    return data
}

// SAVE_POST 
export async function getBookmarks() {
  const { data } = await axios.get(`${BASE_URL}/users/bookmarks`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
  })
  return data
}
export async function savePostRequest(postId: string) {
  const { data } = await axios.put(`${BASE_URL}/posts/${postId}/bookmark`, {}, {
    headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
  })
  return data
}
