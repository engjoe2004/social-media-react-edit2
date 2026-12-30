import { useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { getUserPosts } from "../Services/userService";
import type { PostI } from "../Types/posts";

import PostCard from "../Components/Post/PostCard";
import Sidebar from "../Components/Sidebar";
import SuggestionsSidebar from "../Components/SuggestionsSidebar";
import { getAllPosts, getFollowingPosts, getSavedPosts } from "../Services/PostService";
import PostSkelton from "../Components/Post/PostSkelton";
import AddPost from "../Components/Post/AddPost";
import { useInfiniteQuery } from "@tanstack/react-query";


export default function Feed() {

  const [params] = useSearchParams()
  const tab = params.get('tab') ?? 'feed'
  const user = useContext(userContext)!.user
  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['allPosts', tab, user?._id],
    initialPageParam: 1,
    queryFn: async ({ pageParam }): Promise<{ posts: PostI[]; next?: number }> => {
      const res: any = tab === 'mine' ? await getUserPosts(user!._id)
        : tab === 'community' ? await getFollowingPosts()
        : tab === 'saved' ? await getSavedPosts()
        : await getAllPosts(pageParam)
      return {
        posts: res.data.data.posts ?? res.data.data.bookmarks ?? [],
        next: tab === 'feed' ? res.data.meta?.pagination?.nextPage : undefined,
      }
    },
    getNextPageParam: (last) => last.next,
    enabled: tab !== 'mine' || !!user,
  })
  const posts = data?.pages.flatMap((page) => page.posts) ?? []
  return (
    <main>
      <title>Feed</title>
      <div className="mx-auto p-3 lg:p-14">
        <div className="grid grid-cols-12 gap-5">

          {/* Left Sidebar */}
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-25">
              <Sidebar />
            </div>
          </div>

          {/* Feed Posts */}
          <div className="col-span-12 lg:col-span-6">
            {(tab === 'feed' || tab === 'mine') && <AddPost getPosts={refetch} />}
            {isLoading ? <PostSkelton />
              : isError && !posts.length ? <p className="p-4 text-red-600">These posts didn’t load. Refresh to try again.</p>
              : posts.length ? posts.map((post) => <PostCard key={post._id} post={post} getPosts={refetch} />)
              : <p className="p-4 text-slate-500">{tab === 'saved' ? 'No saved posts yet. Use Save on any post.' : tab === 'community' ? 'No posts yet. Follow people to see them here.' : 'No posts yet.'}</p>}
            {hasNextPage && <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage} className="mb-5 w-full rounded-2xl bg-white py-3 font-semibold text-blue-500 shadow-lg disabled:opacity-50">{isFetchingNextPage ? 'Loading…' : 'Load more'}</button>}
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-25">
              <SuggestionsSidebar />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
