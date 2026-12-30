import { Mail, Users, FileText, Bookmark, Camera } from "lucide-react";

import { useContext} from "react";

import { useParams } from "react-router-dom";
import type { UserI } from "../Types/user";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import PostCard from "../Components/Post/PostCard";
import { authContext } from "../Context/AuthContext";
import { changePassword, getUserPosts, getUserProfile } from "../Services/userService";
import type { PostI } from "../Types/posts";
import ProfileSkeleton from "../Components/ProfileSkeleton";
import { userContext } from "../Context/UserContext";

export default function Profile() {
  
  const me = useContext(userContext)!.user
  const { id } = useParams()
  const isOwn = !id || id === me?._id
  const other = useQuery({
    queryKey: ['profile', id],
    queryFn: () => getUserProfile(id!),
    enabled: !isOwn,
    select: (res): UserI => res.data.data.user,
  })
  const user = isOwn ? me : other.data
  const { data: posts = [], refetch } = useQuery({
    queryKey: ['myPosts', user?._id],
    queryFn: () => getUserPosts(user!._id),
    enabled: !!user,
    select: (res): PostI[] => res.data.data.posts,
  })

  return (
    <>
   
{user?
    <main>
      <title>{isOwn ? "My Profile" : user.name}</title>

      <div className="mx-auto max-w-7xl p-6">
        {/* Header card */}
        <div className="overflow-hidden rounded-3xl bg-white pb-10 shadow-lg">
          {/* Cover */}
          <div className="relative h-40 sm:h-80 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-400">
            {isOwn && <button className="absolute right-6 top-6 flex items-center gap-2 rounded-xl bg-slate-900/50 px-4 py-2.5 text-sm font-bold text-white backdrop-blur hover:bg-slate-900/70">
              <Camera size={18} />
              Add cover
            </button>}
          </div>

          {/* Profile card */}
          <div className="relative mx-12 -mt-24 rounded-3xl bg-gradient-to-b from-slate-50 to-white p-8 shadow-lg">
            {/* Identity + stats */}
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="flex h-24 w-24 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-full bg-slate-200 text-5xl font-bold text-slate-600 ring-8 ring-white overflow-hidden">
                <img src={user?.photo} alt="" />
                </div>

                <div>
                  <h2 className="break-words text-2xl sm:text-4xl font-bold text-slate-900">{user?.name}</h2>
                  <p className="text-xl text-slate-400">@{user?.username}</p>

                  <span className="mt-2 flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-500">
                    <Users size={16} />
                    Route Posts member
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="min-w-24 flex-1 sm:min-w-36 sm:flex-none rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Followers
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{user?.followersCount}</p>
                </div>

                <div className="min-w-24 flex-1 sm:min-w-36 sm:flex-none rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Following
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{user?.followingCount}</p>
                </div>

                <div className="min-w-24 flex-1 sm:min-w-36 sm:flex-none rounded-2xl border border-slate-100 bg-white px-6 py-4 text-center shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    Bookmarks
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{user?.bookmarksCount}</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* About */}
              <div className="min-w-0 break-words md:col-span-2 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                <h3 className="font-bold text-slate-900">About</h3>

                <div className="mt-4 flex items-center gap-3 text-slate-700">
                  <Mail size={18} className="text-slate-500" />
                  {user?.email}
                </div>

                <div className="mt-3 flex items-center gap-3 text-slate-700">
                  <Users size={18} className="text-slate-500" />
                  Active on Route Posts
                </div>
              </div>

              {/* Counters */}
              <div className="flex flex-col gap-5">
                <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                    {isOwn ? "My posts" : "Posts"}
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{posts.length}</p>
                </div>

                <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-blue-900">
                    Saved posts
                  </p>
                  <p className="mt-1 text-3xl font-bold text-slate-900">{user.bookmarksCount ?? 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-3 shadow-lg">
          <div className="flex items-center gap-1 rounded-2xl bg-slate-100 p-1">
            <button className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 sm:px-5 sm:py-3 text-base font-bold text-blue-500 shadow-sm">
              <FileText size={20} />
              {isOwn ? "My Posts" : "Posts"}
            </button>

            {isOwn && <button className="flex items-center gap-2 rounded-xl px-3 py-2 sm:px-5 sm:py-3 text-base font-bold text-slate-700 hover:bg-slate-200">
              <Bookmark size={20} />
              Saved
            </button>}
          </div>

          <span className="mr-3 rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-500">
            {posts.length}
          </span>
        </div>

        {/* Posts */}
        <div className="mx-auto mt-5 max-w-2xl">
          {posts.length ? posts.map((post) => <PostCard key={post._id} post={post} getPosts={refetch} />)
            : <p className="text-slate-500">{isOwn ? "You have not posted yet." : "No posts yet."}</p>}
        </div>
        {isOwn && <ChangePassword />}
      </div>
    </main>:other.isError ? <p className="p-10 text-center">This profile didn’t load. Go back and try again.</p> : <ProfileSkeleton/>

}
    
    </>
  );
}

function ChangePassword() {
  const setUserToken = useContext(authContext)!.setUserToken
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ defaultValues: { password: '', newPassword: '', confirm: '' } })
  async function submit({ password, newPassword }: { password: string; newPassword: string }) {
    try {
      const { data } = await changePassword({ password, newPassword })
      const token = data.data?.token ?? data.token
      if (token) { localStorage.setItem('userToken', token); setUserToken?.(token) }
      reset()
      toast.success('Password changed')
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Could not change password')
    }
  }
  const field = 'w-full rounded-xl bg-slate-100 px-4 py-3'
  return (
    <form id="password" onSubmit={handleSubmit(submit)} className="mx-auto mt-5 max-w-2xl space-y-3 rounded-3xl bg-white p-6 shadow-lg">
      <h3 className="font-bold text-slate-900">Change password</h3>
      <input type="password" aria-label="Current password" placeholder="Current password" autoComplete="current-password" className={field} {...register('password', { required: 'Enter your current password' })} />
      <input type="password" aria-label="New password" placeholder="New password" autoComplete="new-password" className={field} {...register('newPassword', { pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/, message: 'Use 8+ characters with upper, lower, number and symbol' }, required: 'Enter a new password' })} />
      <input type="password" aria-label="Confirm new password" placeholder="Confirm new password" autoComplete="new-password" className={field} {...register('confirm', { validate: (v, all) => v === all.newPassword || 'Passwords don’t match' })} />
      <p className="text-sm text-red-600">{errors.password?.message || errors.newPassword?.message || errors.confirm?.message}</p>
      <button disabled={isSubmitting} className="rounded-xl bg-blue-500 px-5 py-2.5 font-bold text-white disabled:opacity-50">Change password</button>
    </form>
  )
}
