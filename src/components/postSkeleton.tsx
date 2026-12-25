import {Skeleton} from "@heroui/react";

export function PostSkeleton() {

  return (
   <>
    {[0,1,2].map(()=>(
         <article  className="relative w-full overflow-hidden rounded-3xl border border-indigo-100 bg-white/80 shadow-xl shadow-indigo-100/60 ">
      {/* Accent bar */}
      <div className="h-1 w-full bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500" />

      {/* Section 1: Header */}
      <header className="flex items-start justify-between gap-3 p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-linear-to-br from-blue-500 to-violet-500 p-0.5">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full border-2 border-white" />
          </div>

          <div className="space-y-2">
            <Skeleton className="h-3.5 w-32 rounded-lg" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-3 w-16 rounded-lg" />
              <Skeleton className="h-3 w-24 rounded-lg" />
              <Skeleton className="h-4 w-14 rounded-full" />
            </div>
          </div>
        </div>

        <Skeleton className="h-8 w-8 rounded-full" />
      </header>

      {/* Section 2: Content */}
      <section>
        <div className="space-y-2 px-4 pb-3">
          <Skeleton className="h-3 w-4/5 rounded-lg" />
          <Skeleton className="h-3 w-3/5 rounded-lg" />
        </div>

        <div className="mx-3">
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </section>

      {/* Stats */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-3 w-14 rounded-lg" />
        </div>

        <div className="flex items-center gap-4">
          <Skeleton className="h-3 w-16 rounded-lg" />
          <Skeleton className="h-3 w-20 rounded-lg" />
          <Skeleton className="h-3 w-16 rounded-lg" />
        </div>
      </div>

      {/* Section 3: Actions */}
      <div className="mx-4 grid grid-cols-3 gap-2 border-y border-indigo-100 py-2">
        <Skeleton className="h-9 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
      </div>

      {/* Top comment */}
      <div className="space-y-2 p-4">
        <div className="flex items-start gap-2">
          <Skeleton className="h-8 w-8 shrink-0 rounded-full" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-14 w-3/4 rounded-2xl" />
            <div className="flex items-center gap-3 px-3">
              <Skeleton className="h-3 w-20 rounded-lg" />
              <Skeleton className="h-3 w-8 rounded-lg" />
              <Skeleton className="h-3 w-8 rounded-lg" />
            </div>
          </div>
        </div>

        <Skeleton className="h-3 w-32 rounded-lg" />
      </div>
    </article>
    ))}   
   </>
  );
}
// Notification_Skeleton
export function NotificationSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="flex items-center gap-3 border-t border-indigo-100 p-4">
          <Skeleton className="h-11 w-11 shrink-0 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-3/5 rounded-lg" />
            <Skeleton className="h-3 w-2/5 rounded-lg" />
          </div>
        </div>
      ))}
    </>
  )
}