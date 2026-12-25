import { useContext, useEffect, useState } from "react"
import { getSinglePost } from "../services/posts.services"
import { isAxiosError } from "axios"
import type { IPostCard } from "../types/postCard"
import { Link, useParams } from "react-router"
import { LuArrowLeft, LuEllipsis, LuGlobe, LuMessageCircle, LuShare2, LuThumbsUp, LuTrash2 } from "react-icons/lu"
import { AlertDialog, Avatar, Button, Dropdown, Label, Spinner } from "@heroui/react"
import { DeleteComment, getPostComments } from "../services/comment.services"
import type { IComments } from "../types/comments"
import AddComment from "./AddComment"
import { userContext } from "../context/UserProfileContext"
import EditComments from "./EditComment"

export default function PostDetails() {

    const [postDetailsData,setPostDetailsData] = useState<IPostCard>()
    const [postComments,setPostComments] = useState<IComments[]>([])
    const [showComment, setShowComment] = useState<boolean>(false)
    const [isLoading, setLoading] = useState(true)
    const [editingId, setEditingId] = useState("")
    const { postId } = useParams()
    const { user } = useContext(userContext)
    const [deletingId, setDeletingId] = useState("")


    async function getPostsDetails(postId:string){
      try {
        const {data} = await getSinglePost(postId)
        const Details:IPostCard = data.post
        setPostDetailsData(Details)
        console.log(data)

      } catch (error) {
        if(isAxiosError(error)){
          console.log(error.response)
        }
      }
      finally{
        setLoading(false)
      }
    }


     async function getComments(postId:string){
      try {
        const {data} = await getPostComments(postId)
        const listComments: IComments[] = data.comments
        setPostComments(listComments)
        console.log(data)

      } catch (error) {
        if(isAxiosError(error)){
          console.log(error.response)
        }
      } 
    }
    function refetchPost() {
      if (postId) {
        getPostsDetails(postId)
        getComments(postId)
      }
    }
    async function deleteComment() {
      if (!postId) return
      try {
        await DeleteComment(postId, deletingId)
        setDeletingId("")
        refetchPost()
      } catch (error) {
        console.log(error)
      }
    }
    useEffect(()=>{
      if(postId){
        getPostsDetails(postId)
        getComments(postId)
        
      }
    },[postId])
    if (isLoading) {
      return (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      )
    }
  return (
    <>
   {postDetailsData && 
     <main className="mx-auto w-full max-w-2xl px-4 py-6">
      {/* Back */}
      <Link to="/" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-blue-600">
        <LuArrowLeft className="h-4 w-4" />
        Back to posts
      </Link>

      <article className="overflow-hidden rounded-3xl border border-indigo-100 bg-white/80 shadow-xl shadow-indigo-100/60">
        <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

        {/* Header */}
        <header className="flex items-center gap-3 p-4">
          <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
            <Avatar size="md" className="border-2 border-white">
              <Avatar.Image src={postDetailsData.user.photo} alt={postDetailsData.user.name} />
              <Avatar.Fallback>{postDetailsData.user.name.charAt(0)}</Avatar.Fallback>
            </Avatar>
          </div>

          <div>
            <h1 className="text-sm font-bold text-slate-800">{postDetailsData.user.name} </h1>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{postDetailsData.user.username}</span>
              <span>{new Date(postDetailsData.createdAt).toLocaleString("en-US" , {timeStyle:"short" , dateStyle:"medium"})}</span>
              <span className="flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 font-medium text-violet-600">
                <LuGlobe className="h-3 w-3" />
                {postDetailsData.privacy}
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <p className="px-4 pb-4 text-base leading-relaxed text-slate-700">
          {postDetailsData.body}
        </p>
        {postDetailsData.image && (
          <img
            src={postDetailsData.image}
            alt="Post"
            className="max-h-120 w-full object-cover"
          />
        )}

        {/* Stats */}
        <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-500 text-white">
              <LuThumbsUp className="h-3 w-3" />
            </span>
            <span className="font-medium">{postDetailsData.likesCount}</span>
          </div>
          <div className="flex gap-4">
            <span>{postDetailsData.sharesCount}</span>
            <span>{postDetailsData.commentsCount}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mx-4 grid grid-cols-3 border-y border-indigo-100 py-1">
          <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-pink-50 hover:text-pink-500">
            <LuThumbsUp size={18} />
            Like
          </button>
          <button onClick={()=>{
            setShowComment(!showComment)
          }} className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-500">
            <LuMessageCircle size={18} />
            Comment
          </button>
          <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 hover:bg-violet-50 hover:text-violet-500">
            <LuShare2 size={18} />
            Share
          </button>
        </div>

        {/* Comments */}
        <section className="space-y-4 p-4">
          <h2 className="text-base font-bold text-slate-800">Comments</h2>

          {/* Write comment */}
          <AddComment postId={postDetailsData._id} refetchPost={refetchPost}  />
          
          {postComments.map((comment) => (
                  <div key={comment._id} className="flex items-start gap-2">
                    <Avatar size="sm">
                      <Avatar.Image src={comment.commentCreator.photo} alt={comment.commentCreator.name} />
                      <Avatar.Fallback>{comment.commentCreator.name.charAt(0)}</Avatar.Fallback>
                    </Avatar>

                    {editingId === comment._id ? (
                      <div className="flex-1">
                        <EditComments comment={comment} refetchPost={refetchPost} closeEdit={() => setEditingId("")} />
                      </div>
                    ) : (
                      <div>
                        <div className="rounded-2xl bg-violet-50 px-3 py-2">
                          <h3 className="text-xs font-bold text-slate-900">{comment.commentCreator.name}</h3>
                          <p className="text-sm text-slate-800">{comment.content}</p>
                        </div>
                        <span className="px-3 text-xs text-slate-400">
                        {new Date(comment.createdAt).toLocaleString("en-US", { timeStyle: "short", dateStyle: "short" })}
                        </span>
                      </div>
                    )}

                    {user?._id === comment.commentCreator._id && (
                      <Dropdown>
                        <Button isIconOnly size="sm" variant="ghost" aria-label="Comment options" className="ml-auto">
                          <LuEllipsis />
                        </Button>
                        <Dropdown.Popover>
                          <Dropdown.Menu aria-label="Comment options">
                            <Dropdown.Item id="edit" textValue="Edit comment" onClick={() => setEditingId(comment._id)}>
                              <Label>Edit comment</Label>
                            </Dropdown.Item>
                            <Dropdown.Item id="delete" textValue="Delete comment" onClick={() => setDeletingId(comment._id)}>
                              <Label className="flex items-center gap-2 text-red-500">
                                <LuTrash2 />
                                Delete comment
                              </Label>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown.Popover>
                      </Dropdown>
                    )}
                  </div>
                ))}
               
        </section>
        <AlertDialog.Backdrop isOpen={deletingId !== ""} onOpenChange={() => setDeletingId("")}>
          <AlertDialog.Container>
            <AlertDialog.Dialog className="sm\:max-w-\[400px\]">
              <AlertDialog.Header>
                <AlertDialog.Icon status="danger" />
                <AlertDialog.Heading>Delete this comment?</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>This action cannot be undone.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="tertiary">Cancel</Button>
                <Button variant="danger" onPress={deleteComment}>Delete</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
        
      </article>
    </main>
   }
  </>
  )
}
