import { useContext, useEffect, useState } from "react"
import { userContext } from "../context/UserProfileContext"
import type { IPostCard } from "../types/postCard"
import { PostSkeleton } from "./postSkeleton"
import PostCard from "./PostCard/PostCard"
import { getAllPosts } from "../services/posts.services"

export default function MyPosts({ onCount }: { onCount?: (n: number) => void }) {
    const { user } = useContext(userContext)
    const [posts, setPosts] = useState<IPostCard[]>([])
    const [isLoading, setLoading] = useState(true)

     async function getMyPosts() {
    if (!user?._id) return
    try {
      const { data } = await getAllPosts()
      const post = data.posts.filter((p: IPostCard) => p.user._id === user._id)
      setPosts(post)
      onCount?.(post.length)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    getMyPosts()
  }, [user?._id])

   if (isLoading) return <PostSkeleton />


  return (
     <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} refetchPost={getMyPosts} />
      ))}
    </div>
  )
}
