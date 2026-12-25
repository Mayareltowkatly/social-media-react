import { LuBell, LuCheckCheck} from "react-icons/lu"
import type { INotification } from "../../types/notification"
import { useEffect, useState } from "react"
import { isAxiosError } from "axios"
import { getNotifications } from "../../services/notifications.services"
import { NotificationSkeleton } from "../../components/postSkeleton"

export default function Notification() {
  const  [notifications, setNotifications] = useState<INotification[]>([])
  const [isLoading, setIsLoading] = useState(true)

  async function getAllNot() {
    try {
      const {data} = await getNotifications()
      setNotifications(data.notifications)
    } catch (error) {
      if(isAxiosError(error)){
        console.log(error.response)
      }     
    }
     finally {
    setIsLoading(false)
  }
  }

  useEffect(() => {
    getAllNot()
  }, [])
  
  return (
   <main className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-100/60">
        <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

        {/* Header */}
        <header className="flex items-center justify-between gap-3 p-4">
          <h1 className="flex items-center gap-2 text-lg font-bold text-slate-800">
            <LuBell className="text-violet-600" />
            Notifications
          </h1>
          <button className="flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-600 hover:bg-violet-100">
            <LuCheckCheck />
            Mark all as read
          </button>
        </header>

      {/* Unread */}
        {isLoading ? <NotificationSkeleton /> :
        notifications.map((not) => (
          <div key={not._id}
            className={`flex items-center gap-3 border-t border-indigo-100 p-4 ${not.isRead ? "" : "bg-violet-50/50"}`}
          >
            <img src={not.actor.photo} alt={not.actor.name} 
            className="h-11 w-11 shrink-0 rounded-full object-cover"
            />

            <div className="flex-1">
              <p className="text-sm text-slate-700">
                <b>{not.actor.name}</b>
                {not.type === "like_post" && " liked your post"}
                {not.type === "comment_post" && " commented on your post"}
              </p>
              <p className="text-xs text-slate-400">
                {new Date(not.createdAt).toLocaleString("en-US")}
              </p>
            </div>

            {!not.isRead && <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />}
          </div>
        ))
      }
      </section>
    </main>
  )
}
