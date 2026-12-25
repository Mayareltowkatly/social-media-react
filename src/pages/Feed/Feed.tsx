import PostCard from "../../components/PostCard/PostCard";
import Sidebar from "../../components/SideBar/SideBar";
import SuggestedFriends from "../../components/SideBar/SuggestedsBar";
import { getAllPosts } from "../../services/posts.services";
import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import type { IPostCard } from "../../types/postCard";
import { PostSkeleton } from "../../components/postSkeleton";
import CreatePostBox from "../../components/CreatePostBox";
import MyPosts from "../../components/MyPosts";
import SavedPosts from "../../components/SavedPosts";
// import { useQuery } from '@tanstack/react-query'


export default function Feed() {

   // const {data, isLoading, isFetching, isError, error} = useQuery({
    //     queryKey: ["getPosts"],
    //     queryFn: qetAllPosts,
    //     select: (data)=> data.data.posts
    // })
    // const posts:IpostCard[] = data 
    const [postArr,setpostArr] = useState<IPostCard[]>([])
    const [isLoading, setLoading] = useState(true)
    const [tab, setTab] = useState("feed")

    async function getPosts(){
      try {
        const {data} = await getAllPosts()
        console.log(data)

        const allPosts:IPostCard[] = data.posts
        setpostArr(allPosts)
      } catch (error) {
        if(isAxiosError(error)){
          console.log(error.response)
        }
      }
      finally{
        setLoading(false)
      }
    }
    useEffect(()=>{
      getPosts()

    },[])
  return (
    <>
      <section className="space-y-6">
        <div className='mx-auto grid max-w-[1800px] grid-cols-12 items-start gap-6 px-4 py-6 lg:px-6 '>
          <div className="sticky top-6 col-span-3 hidden lg:block">
              <Sidebar  onChange={setTab}/>
          </div>
          <div className="col-span-12 min-w-0 space-y-6 lg:col-span-6">
            {tab === "my-posts" ? (
              <MyPosts />
            ) : tab === "saved" ? (
              <SavedPosts />
            ) : (
              <>
                <CreatePostBox refetchPost={getPosts} />
                {isLoading ? <PostSkeleton /> : postArr.map((post) => (
                  <PostCard key={post._id} post={post} refetchPost={getPosts} />
                ))}
              </>
            )}
          </div>
          <div className="sticky top-6 col-span-3 hidden lg:block">
            <SuggestedFriends />
          </div>
        </div>
      </section>
    </>
  )
}
