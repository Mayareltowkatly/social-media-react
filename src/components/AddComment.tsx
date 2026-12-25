import { isAxiosError } from "axios"
import { CreateComment } from "../services/comment.services"
import { useContext, useRef, useState } from "react"
import { LuImage, LuSend, LuSmile } from "react-icons/lu"
import { CiCircleRemove } from "react-icons/ci"
import  EmojiPicker  from "emoji-picker-react"
import { Avatar, Spinner } from "@heroui/react"

import { userContext } from "../context/UserProfileContext"

export default function AddComment({postId, refetchPost}: {postId:string , refetchPost: () => void}) {

    const textInput = useRef<HTMLTextAreaElement>(null)
    const imgInput = useRef<HTMLInputElement>(null)
    const [userImgIn,setUserImgIn] = useState<File>()
    const [showEmoji, setShowEmoji] = useState(false)
    const[loading, setLoading]=useState(false)
    const { user} = useContext(userContext)

    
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
      if (textInput.current) textInput.current.value += emoji
    }


   async function sendComment(postId:string) {
    const content = textInput.current?.value.trim()    
    const formData = new FormData()

    if(content ){
        formData.append("content",content )
    }
    if(userImgIn ){
        formData.append("image", userImgIn )
    }
    if (!content && !userImgIn) return

   setLoading(true)
     
    try {
        const data = await CreateComment(postId, formData)
        console.log(data)
        if (textInput.current)
            textInput.current.value = ""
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

  return (
     <div className="rounded-3xl border border-indigo-100 bg-white shadow-lg shadow-indigo-100/60">
      <div className="flex items-start gap-3 p-4">
        {/* Avatar */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-500 text-white">
          <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
            <Avatar size="md" className="border-2 border-white">
              <Avatar.Image src={user?.photo} alt={user?.name} />
              <Avatar.Fallback>{user?.name?.charAt(0)}</Avatar.Fallback>
            </Avatar>
          </div>
        </div>

        {/* Comment box */}
        <div className="min-w-0 flex-1 rounded-2xl border border-indigo-100 bg-violet-50/50 px-3 py-2 focus-within:border-violet-400">
          <textarea
            ref={textInput}
            placeholder={`Comment as ${user?.name.trim().split(" ")[0]} ...`}
            rows={2}
            className="w-full resize-none bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
           {userImgIn && 
             <div className="showImg  relative bg-gray-200 p-3 rounded-lg">
                <img src={URL.createObjectURL(userImgIn)} className="w-full"/>
                <button onClick={()=>{
                    removeImg()
                }} aria-label="Remove image" className="absolute top-1 right-1 rounded-full bg-white"> 
                <CiCircleRemove  className="absolute top-3 right-2" />
                </button>  
            </div>
           }
            {showEmoji && (
            <EmojiPicker
              className="my-picker my-picker " width="50%"
              onEmojiClick={(emojiData) => addEmoji(emojiData.emoji)}
            />
          )} 
          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
               {/* img */}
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

            <button
            onClick={()=>{
                sendComment(postId)
            }}
            //   disabled={!content.trim()}
              aria-label="Send comment"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-500 text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
            {loading ? <Spinner/> : <LuSend size={16} />}
            </button>
           
          </div>
        </div>
      </div>
    </div>
  )
}
