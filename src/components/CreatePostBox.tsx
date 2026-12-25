import { Avatar, Spinner } from "@heroui/react"
import { isAxiosError } from "axios"
import { useContext, useRef, useState } from "react"
import { LuGlobe, LuImage, LuSend, LuSmile } from "react-icons/lu"
import { CreatePost } from "../services/posts.services"
import { CiCircleRemove } from "react-icons/ci"
import EmojiPicker from "emoji-picker-react"

import { userContext } from "../context/UserProfileContext"

export default function CreatePostBox ({refetchPost} : {refetchPost: () => void}) {
  
  //  const textInput = useRef<HTMLTextAreaElement>(null)
    const imgInput = useRef<HTMLInputElement>(null)
    const [userImgIn,setUserImgIn] = useState<File>()
    const [showEmoji, setShowEmoji] = useState(false)
    const[loading, setLoading]=useState(false)
    const privacyInput = useRef<HTMLSelectElement>(null)
    const [text, setText] = useState("")

    const {user} = useContext(userContext)

    function getImg(){
        const imgFile = imgInput.current?.files![0] 
        console.log(imgFile)
        setUserImgIn(imgFile)
    }
    function removeImg() {
        setUserImgIn(undefined)
        if (imgInput.current) imgInput.current.value = ""
    }
     function addEmoji(emoji: string) {
      setText(text + emoji)
    }


   async function addPost() {
    const content = text.trim()  
    const formData = new FormData()

    if(content ){
        formData.append("body",content )
    }
    if(userImgIn ){
        formData.append("image", userImgIn )
    }
    if (!content && !userImgIn) return
    formData.append("privacy", privacyInput.current?.value ?? "public") 
   setLoading(true)

   
     
    try {
        const data = await CreatePost(formData)
        console.log(data)
        setText("")
        removeImg()
        refetchPost()



    } catch (error) {
    if(isAxiosError(error)){
        console.log(error.response)
    }
    }
    finally{
        setLoading(false)
    }
    
   }

  const isEmpty = text.trim() === "" && !userImgIn

  return (
    <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-100/60">
      <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

      <div className="space-y-3 p-4">
        {/* User + privacy */}
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
            <Avatar size="md" className="border-2 border-white">
              <Avatar.Image src={user?.photo} alt={user?.name} />
              <Avatar.Fallback>{user?.name?.charAt(0)}</Avatar.Fallback>
            </Avatar>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">{user?.name}</h3>
            <div className="mt-1 flex w-fit items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-600">
              <LuGlobe />
              <select ref={privacyInput} aria-label="Post privacy" className="bg-transparent outline-none">
                <option value="public">Public</option>
                <option value="following">Followers</option>
                <option value="only_me">Only me</option>
              </select>
            </div>
          </div>
        </div>

        {/* Text */}
        <textarea
        //  ref={textInput}
          value={text}
          onChange={(e)=>
            setText(e.target.value)
          }
          rows={3}
          placeholder={`Comment as ${user?.name.trim().split(" ")[0]} ...`}
          className="w-full resize-none rounded-2xl border border-indigo-100 bg-violet-50/50 px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-violet-400"
        />

        {/* Actions */}
          <div className="flex items-center justify-between gap-2 border-t border-indigo-100 pt-3">
            <div className="flex flex-wrap gap-1">
              <button 
                onClick={()=>{
                imgInput.current?.click()
              }} aria-label="Add image" className="rounded-full p-2 text-slate-500 hover:bg-blue-100 hover:text-blue-500">
                <LuImage size={18} />
              </button>
              <input onChange={getImg} ref={imgInput} type='file' hidden/>
                {/* emoji */}
              <button onClick={() => setShowEmoji(!showEmoji)} aria-label="Add emoji" className="rounded-full p-2 text-slate-500 hover:bg-violet-100 hover:text-violet-500">
                <LuSmile size={18} />
              </button>
            </div>
          </div>  
          {userImgIn && 
             <div className="showImg  relative bg-gray-200 p-3 rounded-lg">
                <img src={URL.createObjectURL(userImgIn)} className="w-full"/>
                <button onClick={()=>{
                    removeImg()
                }} aria-label="Remove image" className="absolute top-1 right-1 rounded-full bg-white"> 
                <CiCircleRemove  className="absolute top-1 right-2 text-gray-700 bg-white rounded-full font-bold" />
                </button>  
            </div>
           }
            {showEmoji && (
            <EmojiPicker
              className="my-picker my-picker " width="50%"
              onEmojiClick={(emojiData) => addEmoji(emojiData.emoji)}
            />
          )} 

          <button 
           onClick={()=>{
            addPost()
            }}
            disabled={isEmpty || loading}
            className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
            Post
             {loading ? <Spinner/> : <LuSend size={16} />}
          </button>
        </div>
      </div>
  )
}
