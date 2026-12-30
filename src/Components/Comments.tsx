import { Link } from "react-router-dom";
import { useContext, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { createComment, deleteComment, getAllPostsComments, updateComment } from '../Services/CommentService'
import { userContext } from '../Context/UserContext'

export default function Comments({ postId }: { postId: string }) {
  const user = useContext(userContext)!.user
  const client = useQueryClient()
  const [text, setText] = useState('')
  const [editing, setEditing] = useState<{ id: string; text: string } | null>(null)
  const [confirmId, setConfirmId] = useState('')
  const { data: comments = [], isLoading, isError } = useQuery({ queryKey: ['comments', postId], queryFn: () => getAllPostsComments(postId) })
  const save = useMutation({
    mutationFn: (action: () => Promise<unknown>) => action(),
    onSuccess: () => client.invalidateQueries(),
    onError: (e: any) => toast.error(e.response?.data?.message || 'Could not save your comment'),
  })
  function add(e: FormEvent) {
    e.preventDefault()
    if (text.trim()) save.mutate(() => createComment(postId, text.trim()), { onSuccess: () => setText('') })
  }
  return (
    <div className="space-y-4">
      {isLoading && <p className="text-sm text-gray-500">Loading comments…</p>}
      {isError && <p className="text-sm text-red-600">Comments didn’t load. Refresh to try again.</p>}
      {!isLoading && !isError && !comments.length && <p className="text-sm text-gray-500">No comments yet. Write the first one.</p>}
      {comments.map((c) => (
        <div key={c._id} className="flex gap-2.5">
          <img src={c.commentCreator.photo} alt={c.commentCreator.name} className="h-8 w-8 shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <div className="rounded-2xl bg-gray-100 px-3 py-2">
              <p className="text-sm font-semibold text-gray-900"><Link to={`/profile/${c.commentCreator._id}`} className="hover:underline">{c.commentCreator.name}</Link></p>
              {editing?.id === c._id ? (
                <input autoFocus aria-label="Edit comment" value={editing.text} onChange={(e) => setEditing({ id: c._id, text: e.target.value })} className="w-full rounded-lg bg-white px-2 py-1 text-sm" />
              ) : <p className="break-words text-sm text-gray-800">{c.content}</p>}
            </div>
            <div className="mt-1 flex gap-3 px-3 text-xs font-medium text-gray-500">
              <span>{new Date(c.createdAt).toLocaleDateString()}</span>
              {user?._id === c.commentCreator._id && (editing?.id === c._id ? <>
                <button disabled={save.isPending || !editing.text.trim()} onClick={() => save.mutate(() => updateComment(postId, c._id, editing.text.trim()), { onSuccess: () => setEditing(null) })}>Save</button>
                <button onClick={() => setEditing(null)}>Cancel</button>
              </> : <>
                <button onClick={() => setEditing({ id: c._id, text: c.content })}>Edit</button>
                <button className="text-red-600" disabled={save.isPending} onClick={() => confirmId === c._id ? save.mutate(() => deleteComment(postId, c._id)) : setConfirmId(c._id)}>{confirmId === c._id ? 'Confirm delete' : 'Delete'}</button>
              </>)}
            </div>
          </div>
        </div>
      ))}
      <form onSubmit={add} className="sticky bottom-0 flex gap-2 bg-white py-2">
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Write a comment" placeholder="Write a comment..." className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm" />
        <button disabled={save.isPending || !text.trim()} className="rounded-full bg-blue-500 px-4 text-sm font-semibold text-white disabled:opacity-50">Comment</button>
      </form>
    </div>
  )
}
