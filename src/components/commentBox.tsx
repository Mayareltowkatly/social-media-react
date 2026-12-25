import { LuMessageCircle } from 'react-icons/lu';
import AddComment from './AddComment';

export default function CommentBox({ postId, refetchPost, commentsCount  }: { postId: string ,  refetchPost: () => void, commentsCount:number}) {

   return (
    <section className="space-y-3 border-t border-indigo-100 bg-violet-50/30 p-4">
     {commentsCount === 0 && (
        <div className="rounded-2xl border border-dashed border-indigo-200 bg-white px-4 py-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-500 text-white shadow-md shadow-violet-300/50">
            <LuMessageCircle size={22} />
          </span>

          <h3 className="mt-3 text-sm font-bold text-slate-800">
            No comments yet
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Be the first to comment.
          </p>
        </div>
      )}
      
      {/* Write comment */}
      <AddComment postId={postId} refetchPost={refetchPost}/>
    </section>
  )
}
