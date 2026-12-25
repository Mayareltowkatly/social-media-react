import { LuBookmark, LuCamera, LuFileText, LuMail, LuUsers } from "react-icons/lu";
import { useContext, useState } from "react";
import { userContext } from "../../context/UserProfileContext";
import MyPosts from "../../components/MyPosts";
import SavedPosts from "../../components/SavedPosts";

export default function Profile() {
  const {user} = useContext(userContext)
  const [postsCount, setPostsCount] = useState(0)
  const [savePostsCount, setSavePostsCount] = useState(0)
  const [activeTab, setActiveTab] = useState("myPosts");

  return (
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
      {/* Cover */}
      <div className="relative h-60 rounded-3xl bg-linear-to-r from-blue-600 via-indigo-600 to-violet-500">
        <button className="absolute top-4 right-4 flex items-center gap-2 rounded-xl bg-white/20 px-3 py-2 text-sm font-semibold text-white hover:bg-white/30">
          <LuCamera />
          Add cover
        </button>
      </div>

      {/* Card */}
      <section className="relative mx-3 -mt-20 rounded-3xl border border-indigo-100 bg-white p-5 shadow-xl shadow-indigo-100/60 sm:mx-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          {/* User */}
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-1">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-violet-50 text-3xl font-bold text-violet-600">
                <img src={user?.photo} className="rounded-full"/>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{user?.name}</h1>
              <p className="text-sm text-slate-400">{user?.username}</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                <LuUsers />
                Route Posts member
              </span>
            </div>
          </div>

          {/* Numbers */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl border border-indigo-100 px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">FOLLOWERS</p>
              <p className="text-2xl font-bold text-slate-800">{user?.followersCount}</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">FOLLOWING</p>
              <p className="text-2xl font-bold text-slate-800">{user?.followingCount}</p>
            </div>
            <div className="rounded-2xl border border-indigo-100 px-4 py-3 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">BOOKMARKS</p>
              <p className="text-2xl font-bold text-slate-800">{user?.bookmarksCount}</p>
            </div>
          </div>
        </div>

        {/* About + posts */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="space-y-3 rounded-2xl bg-violet-50/60 p-4 text-sm text-slate-600 md:col-span-2">
            <h2 className="font-bold text-slate-800">About</h2>
            <p className="flex items-center gap-2"><LuMail className="text-violet-500" /> {user?.email}</p>
            <p className="flex items-center gap-2"><LuUsers className="text-violet-500" /> Active on Route Posts</p>
          </div>

          <div className="space-y-3">
            <button onClick={()=>{
              setActiveTab("myPosts")
            }} className={`w-full rounded-2xl bg-blue-50/70 p-4 text-left ${
                activeTab === "myPosts" ? "border-2 border-blue-500" : "border-2 border-transparent"
              }`}>
              <p className="flex items-center gap-2 text-xs font-bold text-blue-600"><LuFileText /> MY POSTS</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{postsCount}</p>
            </button>
            <button onClick={()=>{
              setActiveTab("savedPosts")
            }} className={`w-full rounded-2xl bg-blue-50/70 p-4 text-left   ${
              activeTab === "savedPosts" ? "border-2 border-violet-500" : "border-2 border-transparent"
                }`
              }>
              <p className="flex items-center gap-2 text-xs font-bold text-violet-600"><LuBookmark /> SAVED POSTS</p>
              <p className="mt-1 text-2xl font-bold text-slate-800">{savePostsCount}</p>
            </button>
          </div>
        </div>
       <div className="pt-4">
          {activeTab === "myPosts" && (
            <MyPosts onCount={setPostsCount} />
          )}

          {activeTab === "savedPosts" && (
            <SavedPosts onCount={setSavePostsCount} />
          )}
        </div>
      </section>
    </main>
  )
}
