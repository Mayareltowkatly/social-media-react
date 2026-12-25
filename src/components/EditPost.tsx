import { isAxiosError } from "axios"
import { UpdatePost } from "../services/posts.services"
import {  useRef, useState } from "react"
import { LuImage, LuSmile } from "react-icons/lu"
import EmojiPicker from "emoji-picker-react"
import { CiCircleRemove } from "react-icons/ci"
import type { IPostCard } from "../types/postCard"
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdCancel } from "react-icons/md";



export default function EditPost({ post, refetchPost, closeEdit  }: { post: IPostCard, refetchPost: () => void, closeEdit: () => void}) {
    const imgInput = useRef<HTMLInputElement>(null)
    const [userImgIn,setUserImgIn] = useState<File>()
    const [showEmoji, setShowEmoji] = useState(false)
    const[loading, setLoading]=useState(false)
    const [text, setText] = useState(post.body ?? "")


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


   async function editP() {
    const content = text.trim()  
    const formData = new FormData()

    if(content ){
        formData.append("body",content )
    }
    if(userImgIn ){
        formData.append("image", userImgIn )
    }
    if (!content && !userImgIn) return
   setLoading(true)

   
     
    try {
        const data = await UpdatePost(post._id, formData)
        console.log(data)
        removeImg()
        refetchPost()
        closeEdit()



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
    <>
    {/* Text */}
    <textarea
    //  ref={textInput}
        value={text}
        onChange={(e)=>
        setText(e.target.value)
        }
        rows={3}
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

        <div className="flex justify-end m-3 gap-2">
            <button 
        onClick={()=>
        editP()
        }
        disabled={isEmpty || loading}
        className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
        Save
         <IoIosCheckmarkCircle  size={16} />
        </button>
        <button 
        onClick={closeEdit}
        disabled={loading}
        className="flex items-center gap-2 rounded-xl bg-linear-to-r from-pink-600 to-red-400 px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
        Close
         <MdCancel   size={16} />
        </button>
        </div>
    </>    
  )
}


