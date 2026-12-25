import { useEffect, useState } from "react"
import type { IPostCard } from "../types/postCard"
import PostCard from "./PostCard/PostCard"
import { PostSkeleton } from "./postSkeleton"
import { getBookmarks } from "../services/posts.services"

export default function SavedPosts({ onCount }: { onCount?: (n: number) => void }) {
  const [posts, setPosts] = useState<IPostCard[]>([])
  const [isLoading, setLoading] = useState(true)

  async function getSaved() {
    try {
      const { data } = await getBookmarks()
      const saved = data.bookmarks ?? data.posts ?? []
      setPosts(saved)
      onCount?.(saved.length)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getSaved()
  }, [])

  if (isLoading) return <PostSkeleton />
  if (!posts.length) return <p className="text-center text-slate-400">No saved posts</p>

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <PostCard key={post._id} post={{ ...post, bookmarked: true }} refetchPost={getSaved} />
      ))}
    </div>
  )
}