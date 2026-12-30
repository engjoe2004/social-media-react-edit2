import { privacyLabels } from "../../Types/posts";
import { useContext, useState } from "react";
import { Dropdown, Label, Button } from "@heroui/react";
import {
  Globe,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { PostI } from "../../Types/posts";
import { userContext } from "../../Context/UserContext";
import EditPost from "./EditPost";
import toast from "react-hot-toast";
import { deletePost, sharePost, toggleBookmark, toggleLike } from "../../Services/PostService";

export default function PostCard({post,getPosts}:{post:PostI,getPosts:()=>unknown}) {
  const{user} = useContext(userContext)!
  const [isShowingEdit, setIsShowingEdit] = useState(false)
 async function savePost() {
  try{
    await toggleBookmark(post._id)
    toast.success(post.bookmarked ? "Removed from saved" : "Post saved")
    await getPosts()
  }
  catch{
    toast.error("Could not update saved posts")
  }
  }
 async function deleteMYPost() {
    
  try{
    const {data} = await deletePost(post._id)
    console.log(data);
    
    await getPosts()
  }
  catch(err: any){
    toast.error(err.response?.data?.message || 'Could not delete the post');
    
  }

  }

  

  return (
    <div className="mb-5 rounded-3xl bg-white shadow-lg">

      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-3">

        <img
          src={post.user.photo}
          alt={post.user.name}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900">
            <Link to={`/profile/${post.user._id}`} className="hover:underline">{post.user.name}</Link>
          </p>

          <p className="text-xs text-slate-400">
            @{post.user.username}
          </p>

          <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
            <span>
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
            <span>·</span>
            <Globe size={12} />
            <span>{privacyLabels[post.privacy] ?? post.privacy}</span>
          </div>
        </div>

       {
        post?.user?._id == user?._id && <Dropdown>
          <Button aria-label="Menu" variant="ghost">
            <MoreHorizontal size={20} />
          </Button>

          <Dropdown.Popover>
            <Dropdown.Menu>
              <Dropdown.Item id="edit-post" textValue="Edit Post"  onClick={()=>setIsShowingEdit(true)}>
                <Label>Edit Post</Label>
              </Dropdown.Item>

              <Dropdown.Item
                id="delete-post"
                textValue="Delete Post"
                variant="danger"
                onClick={deleteMYPost}
              >
                <Label>Delete Post</Label>
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown.Popover>
        </Dropdown>
       }
      </div>

     {
      isShowingEdit?<EditPost setIsShowingEdit={setIsShowingEdit} post = {post} getPosts = {getPosts}/>:
      <>
       {/* Post Content */}
      {post.body && (
        <div className="px-4 pb-3 text-sm leading-6 text-slate-800">
          {post.body}
        </div>
      )}

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="max-h-[500px] w-full object-cover"
        />
      )}
      </>
     }

      {/* Shared Post */}
      {post.sharedPost && (
        <div className="mx-4 mb-3 overflow-hidden rounded-2xl border border-slate-200">

          <div className="flex items-center gap-2 p-3">
            <img
              src={post.sharedPost.user.photo}
              alt={post.sharedPost.user.name}
              className="h-9 w-9 rounded-full object-cover"
            />

            <div>
              <p className="text-sm font-bold text-slate-900">
                <Link to={`/profile/${post.sharedPost.user._id}`} className="hover:underline">{post.sharedPost.user.name}</Link>
              </p>
              <p className="text-xs text-slate-400">
                @{post.sharedPost.user.username}
              </p>
            </div>
          </div>

          {post.sharedPost.body && (
            <p className="px-3 pb-3 text-sm text-slate-800">
              {post.sharedPost.body}
            </p>
          )}

          {post.sharedPost.image && (
            <img
              src={post.sharedPost.image}
              alt="Shared post"
              className="max-h-[400px] w-full object-cover"
            />
          )}
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-500">

        <div className="flex items-center gap-1">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500">
            <ThumbsUp size={12} className="text-white" fill="white" />
          </span>

          <span>{post.likesCount} likes</span>
        </div>

        <div className="flex gap-3">
          <span>{post.commentsCount} comments</span>
          <span>{post.sharesCount} shares</span>
        </div>
      </div>

      <div className="mx-4 border-t border-slate-200" />

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-around px-2 py-1">

        <LikeShare post={post} onChange={getPosts} />

        <Link
          to={`/postDetails/${post.id}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          <MessageCircle size={18} />
          Comment
        </Link>

                <button onClick={savePost} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <Bookmark size={18} fill={post.bookmarked ? "currentColor" : "none"} />
          {post.bookmarked ? "Saved" : "Save"}
        </button>
      </div>

      <div className="mx-4 border-t border-slate-200" />

      {/* Top Comment */}
      {post.topComment && (
        <div className="p-4">
          <div className="mb-3 flex gap-2">

            <img
              src={post.topComment.commentCreator.photo}
              alt={post.topComment.commentCreator.name}
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <div className="flex justify-between rounded-2xl bg-slate-100 px-3 py-2">

                <div>
                  <p className="text-xs font-bold text-slate-900">
                    <Link to={`/profile/${post.topComment.commentCreator._id}`} className="hover:underline">{post.topComment.commentCreator.name}</Link>
                  </p>

                  <p className="text-sm text-slate-800">
                    {post.topComment.content}
                  </p>
                </div>
              </div>

              <div className="mt-1 flex items-center gap-3 px-1 text-xs font-semibold text-slate-400">
                <button className="hover:text-blue-500">Like</button>
                <button className="hover:text-blue-500">Reply</button>
                <span>
                  {new Date(post.topComment.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* <Link
            to={`/postDetails/${post._id}`}
            className="text-sm font-semibold text-slate-500 hover:text-slate-700"
          >
            View more comments
          </Link> */}
          <Link
            to={`/postDetails/${post._id}`}
            className="text-sm font-semibold flex me-0 text-slate-500 hover:text-slate-700"
          >
           More Details About this Post
          </Link>
        </div>
      )}
    </div>
  )
}
export function LikeShare({ post, onChange }: { post: PostI; onChange: () => unknown }) {
  const { user } = useContext(userContext)!
  const [busy, setBusy] = useState(false)
  const [sharing, setSharing] = useState(false)
  const [text, setText] = useState("")
  const liked = (post.likes as any[]).some((like) => (like?._id ?? like) === user?._id)
  const button = "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"

  async function run(action: () => Promise<unknown>, success?: string) {
    setBusy(true)
    try {
      await action()
      await onChange()
      if (success) { toast.success(success); setSharing(false); setText("") }
    } catch (e: any) {
      toast.error(e.response?.data?.message || "Something went wrong. Try again.")
    }
    setBusy(false)
  }

  return (
    <>
      <button disabled={busy} aria-pressed={liked} onClick={() => run(() => toggleLike(post._id))} className={`${button} ${liked ? "text-blue-500" : "text-slate-600"}`}>
        <ThumbsUp size={18} fill={liked ? "currentColor" : "none"} />
        Like
      </button>
      <button aria-expanded={sharing} onClick={() => setSharing(!sharing)} className={`${button} text-slate-600`}>
        <Share2 size={18} />
        Share
      </button>
      {sharing && (
        <form className="order-last flex basis-full gap-2 p-2" onSubmit={(e) => { e.preventDefault(); run(() => sharePost(post._id, text.trim()), "Post shared") }}>
          <input autoFocus aria-label="Say something about this post" placeholder="Say something (optional)" value={text} onChange={(e) => setText(e.target.value)} className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-2 text-sm" />
          <button disabled={busy} className="rounded-full bg-blue-500 px-4 text-sm font-semibold text-white disabled:opacity-50">Share now</button>
        </form>
      )}
    </>
  )
}
