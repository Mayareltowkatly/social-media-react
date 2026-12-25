import { Avatar, Button, Dropdown, Label,AlertDialog } from "@heroui/react";
import {
  LuGlobe,
  LuEllipsis,
  LuThumbsUp,
  LuMessageCircle,
  LuShare2,
  LuRepeat2,
  LuBookmark,
  LuTrash2,
  LuPencil,
} from "react-icons/lu";
import type { IPostCard } from "../../types/postCard";
import { Link } from "react-router";
import { useContext, useState } from "react";
import { userContext } from "../../context/UserProfileContext";
import EditPost from "../EditPost";
import { DeletePost, likePost, savePostRequest, sharePost } from "../../services/posts.services";
import { isAxiosError } from "axios";
import CommentBox from "../commentBox";



export default function PostCard({post, refetchPost}: {post:IPostCard , refetchPost : ()=> void}) {
  const [showBoxComment, setShowBoxComment] = useState<boolean>(false)
  const { user } = useContext(userContext)
  const isMyPost = user?._id === post.user._id
  const [isEditing, setIsEditing] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [isShared, setIsShared] = useState(false)
  const [isSaved, setIsSaved] = useState(post.bookmarked ?? false)




  async function deletePost() {
  try {
    await DeletePost(post._id)
      setShowDelete(false)
      refetchPost()
    } catch (error) {
    console.log(error)
   }
  }
  async function likeAndUnPost(postId: string) {
    try {
      const res = await likePost(postId)
      console.log(res)
      if(res.success){
        refetchPost()
      }
    }catch (error) {
    if(isAxiosError(error)){
        console.log(error.response)
      }
    }
  }
  async function shareP(postId: string) {
    if (isSharing || isShared) return
    setIsSharing(true)
    
    try {
      const res = await sharePost(postId)
      if (res.success) {
      setIsShared(true)
      refetchPost()
    }
     } catch (error) {
      if (isAxiosError(error)) {
        if (error.response?.status === 409) 
          setIsShared(true)
        else console.log(error.response)
      }
    } finally {
      setIsSharing(false)
    }
  }
  async function savePost() {
    if (isSaved) return
    try {
      await savePostRequest(post._id)
      setIsSaved(true)
      refetchPost()
    } catch (error) {
      if (isAxiosError(error)) console.log(error.response)
    }
  }


  return (
    <article className="relative w-full overflow-hidden rounded-3xl border border-indigo-100 bg-white/80 shadow-xl shadow-indigo-100/60 ">
      {/* Accent bara */}
      <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

      {/* Section 1: Header */}
      <header className="flex items-start justify-between gap-3 p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
            <Avatar size="md" className="border-2 border-white">
              {post.user.photo && <Avatar.Image src={post.user.photo} alt={post.user.name} />}
              <Avatar.Fallback>
                {post.user.name.charAt(0).toUpperCase()}
              </Avatar.Fallback>
            </Avatar>
          </div>

          <div className="min-w-0">
            {post.isShare && (
              <span className="mb-0.5 flex items-center gap-1 text-xs font-semibold text-violet-600">
                <LuRepeat2 className="h-3.5 w-3.5" />
                shared a post
              </span>
            )}
            <h3 className="truncate text-sm font-bold text-slate-800">
              {post.user.name}
            </h3>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
              <span>@{post.user.username}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span>{new Date(post.createdAt).toLocaleString("en-US" , {timeStyle:"short" , dateStyle:"medium"})}</span>
              <span className="flex items-center gap-1 rounded-full bg-violet-50 px-2 py-0.5 font-medium text-violet-600">
                <LuGlobe className="h-3 w-3" />
                {post.privacy}
              </span>
            </div>
          </div>
        </div>

        <Dropdown>
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label="More options"
            className="rounded-full text-slate-400 data-[hovered=true]:bg-violet-50 data-[hovered=true]:text-violet-600"
          >
            <LuEllipsis className="h-5 w-5" />
          </Button>
          <Dropdown.Popover>
            {isMyPost ? (
              <Dropdown.Menu aria-label="Post options">
                <Dropdown.Item id="edit" textValue="Edit post" onClick={() => setIsEditing(!isEditing)}>
                  <Label className="flex items-center gap-2 text-violet-600">
                    <LuPencil />
                    Edit post
                  </Label>
                </Dropdown.Item>
                <Dropdown.Item onClick={()=>{
                  setShowDelete(true)
                }} id="delete" textValue="Delete post">
                  <Label className="flex items-center gap-2 text-red-500">
                    <LuTrash2 />
                    Delete post
                  </Label>
                </Dropdown.Item>
              </Dropdown.Menu>
              ) : (
                <Dropdown.Menu aria-label="Post options">
                  <Dropdown.Item onClick={savePost}
                    id="save" textValue="Save post">
                    <Label className="flex items-center gap-2 text-blue-600">
                      <LuBookmark />
                      {isSaved ? "Saved" : "Save post"}
                    </Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              )}
            </Dropdown.Popover>
          </Dropdown>
      </header>

      {/* Section 2: Content */}
      <section>
        {post.body && (
          <p className="px-4 pb-3 text-sm leading-relaxed text-slate-700">
            {post.body}
          </p>
        )}

        <div className="relative mx-3 overflow-hidden rounded-2xl">
          {post.image && 
            <img
            src={post.image}
            alt="Post"
            className="max-h-\[30rem\] w-full object-cover"
          />
          }
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-violet-900/20 via-transparent to-transparent" />
        </div>
      </section>
      {post.isShare && post.sharedPost && (
        <div className="mx-3 mt-2 overflow-hidden rounded-2xl border border-indigo-100 bg-slate-50">
          <div className="p-3">
           <div className="border-b-2 border-blue-200 pb-3">
              <h4 className="text-sm font-bold text-blue-900">
               {post.sharedPost.user?.name}
              </h4>
           </div>
            {post.sharedPost.body && (
              <p className="mt-4 text-sm text-slate-700">{post.sharedPost.body}</p>
            )}
          </div>

          {post.sharedPost.image && (
            <img
              src={post.sharedPost.image}
              alt="Shared post"
              className="max-h-\[30rem\] w-full object-cover"
            />
          )}
        </div>
      )}
      {isEditing && (
        <EditPost post={post}
        refetchPost={refetchPost}
        closeEdit={() => setIsEditing(false)
        }
        />)}
             {/* Stats */}
      
      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-500 text-white shadow-md shadow-violet-300/50">
            <LuThumbsUp className="h-3 w-3" />
          </span>
          <span className="font-medium">{post.likesCount} likes</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <LuRepeat2 className="h-3.5 w-3.5" />
            {post.sharesCount} shares
          </span>
          <span>{post.commentsCount} comments</span>
          <Link to={`/postDetails/${post._id}`} className="font-semibold text-violet-600">View details</Link>
        </div>
      </div>


     {/* Section 3: Actions */}
      <div className="mx-4 grid grid-cols-3 border-y border-indigo-100 py-1">
        {/* Like */}
        <button onClick={()=>{
          likeAndUnPost(post._id)
        }} className={`group flex ${post.likes.includes(user?._id!) && "bg-pink-200 text-pink-500"} items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition hover:text-pink-500 active:text-fuchsia-600`}>
          <LuThumbsUp size={18} className="group-active:fill-current" />
          Like
        </button>

        {/* Comment */}
        <button onClick={()=>{
            setShowBoxComment(!showBoxComment)
          }} className="group flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-500 active:text-blue-600">
          <LuMessageCircle size={18} className="group-active:fill-current" />
          Comment
        </button>

        {/* Share */}
        {!isMyPost && (
          <button onClick={()=>{
          shareP(post._id)
        }}
         disabled={isSharing || isShared}
         className="group flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold text-slate-600 transition hover:bg-violet-50 hover:text-violet-500 active:text-violet-600">
          <LuShare2 size={18} className="group-active:fill-current" />
          {isSharing ? "Sharing..." : isShared ? "Shared" : "Share"}
        </button>
        )}
      </div>
      {/* comment | share more */}
      {/* <div className="space-y-2 p-4">
        <div className="flex items-start gap-2">
          <img src={post.topComment.commentCreator.photo}
          alt={post.topComment.commentCreator.name}
          className="h-8 w-8 shrink-0 rounded-full object-cover"/>

          <div className="min-w-0">
            <div className="rounded-2xl px-3 py-2">
              <h4 className="text-xs font-bold">{post.topComment.commentCreator.name}</h4>
              <p className="text-sm">{post.topComment.content}</p>
            </div>
            <div className="mt-1 flex items-center gap-3 px-3 text-xs ">
              <span>{new Date(post.topComment.createdAt).toLocaleString("en-US" , {timeStyle:"short" , dateStyle:"medium"})}</span>
              <button className="like">Like</button>
              <button className="reply">Reply</button>
            </div>
          </div>
          <button className="text-sm font-semibold">View more comments</button>
        </div> */}
      {/* </div> */}
      {post.topComment && (
        <div className="space-y-2 p-4">
          <div className="flex items-start gap-2">
            <img
              src={post.topComment.commentCreator.photo}
              alt={post.topComment.commentCreator.name}
              className="h-8 w-8 shrink-0 rounded-full object-cover ring-2 ring-violet-100"
            />

            <div className="min-w-0">
              <div className="rounded-2xl bg-linear-to-r from-blue-50 to-violet-50 px-3 py-2">
                <h4 className="cursor-pointer text-xs font-bold text-slate-900 hover:underline">
                  {post.topComment.commentCreator.name}
                </h4>
                <p className="wrap-break-word text-sm text-slate-800">
                  {post.topComment.content}
                </p>
              </div>

              <div className="mt-1 flex items-center gap-3 px-3 text-xs font-semibold text-slate-500">
                <span className="font-normal text-slate-400">
                  {new Date(post.topComment.createdAt).toLocaleString("en-US", {
                    timeStyle: "short",
                    dateStyle: "medium",
                  })}
                </span>
                <button className="transition hover:text-pink-500 hover:underline">
                  Like
                </button>
                <button className="transition hover:text-blue-500 hover:underline">
                  Reply
                </button>
              </div>
            </div>
          </div>            
          <Link to={`/postDetails/${post._id}`} className="text-sm font-semibold text-violet-600 transition hover:text-blue-600 hover:underline">
            View more comments
          </Link>
        </div>
        
      )}
      {showBoxComment && <CommentBox postId={post._id} refetchPost={refetchPost} commentsCount={post.commentsCount} />}
      <AlertDialog.Backdrop isOpen={showDelete} onOpenChange={setShowDelete}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm\:max-w-\[400px\]">
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete this post?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This action cannot be undone.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button variant="danger" onPress={deletePost}>Delete</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </article>
  );
}

