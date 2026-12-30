import { LikeShare } from "./PostCard";
import { useContext, useState } from "react";
import { Dropdown, Label, Button } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { userContext } from "../../Context/UserContext";
import { deletePost } from "../../Services/PostService";
import EditPost from "./EditPost";
import { privacyLabels } from "../../Types/posts";

import {
    Globe,
    MoreHorizontal,
    ThumbsUp,
    MessageCircle,
    X,
} from "lucide-react";
import Comments from "../Comments";

import { Link, useParams } from "react-router";
import { getSinglePost } from "../../Services/PostService";
import PostSkelton from "./PostSkelton";
import { useQuery } from "@tanstack/react-query";

export default function PostDetails() {
    const { id } = useParams();
//  const [post, setPost] = useState<PostI|null >(null);
const {data:post ,isLoading, isError, refetch } = useQuery({
    queryKey : ['postDetails',id],
    queryFn : ()=>getSinglePost(id!),
    select : (data)=>data?.data?.data?.post

})

const { user } = useContext(userContext)!
    const navigate = useNavigate()
    const client = useQueryClient()
    const [isShowingEdit, setIsShowingEdit] = useState(false)

    async function removePost() {
        try {
            await deletePost(post._id)
            client.removeQueries({ queryKey: ['postDetails', id] })
            client.invalidateQueries()
            navigate('/')
        } catch {
            toast.error('Could not delete the post')
        }
    }

    if (isLoading) return <PostSkelton />;
    if (isError || !post) return <p className="p-10 text-center">Could not load this post. <Link to="/" className="text-blue-500">Back to feed</Link></p>;

    const displayPost = post.sharedPost || post;

    return (
       <>
        <div className="flex items-start gap-3 bg-gray-100 p-4">

            {/* Close */}
            <Link
                to="/"
                className="mt-2 shrink-0 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300"
                aria-label="Close"
            >
                <X className="h-5 w-5" />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden md:h-[calc(100vh-7rem)] md:flex-row rounded-xl bg-white shadow-sm">

                {/* Left: Post Image / Content */}
                <div className="flex max-h-[55vh] min-h-48 items-center justify-center bg-gray-900 md:max-h-none md:flex-1">

                    {displayPost.image ? (
                        <img
                            src={displayPost.image}
                            alt="Post attachment"
                            className="max-h-full max-w-full object-contain"
                        />
                    ) : (
                        <p className="max-w-xl px-8 text-center text-xl leading-relaxed text-white">
                            {displayPost.body || "No post content"}
                        </p>
                    )}

                </div>

                {/* Right: Post Details */}
                <div className="flex w-full min-w-0 flex-col border-t border-gray-200 md:max-w-md md:border-l md:border-t-0">

                    {/* Header */}
                    <div className="flex items-start gap-3 border-b border-gray-200 p-4">

                        <img
                            src={post?.user.photo}
                            alt={post?.user.name}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                        />

                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-[15px] font-semibold text-gray-900">
                                <Link to={`/profile/${post?.user._id}`} className="hover:underline">{post?.user.name}</Link>
                            </h3>

                            <p className="truncate text-sm text-gray-500">
                                @{post?.user.username}
                            </p>

                            <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                                <span>
                                    {new Date(post?.createdAt).toLocaleString()}
                                </span>
                                <span>·</span>
                                <Globe className="h-3 w-3" />
                                <span>{privacyLabels[post.privacy] ?? post.privacy}</span>
                            </div>
                        </div>

                        {post.user._id === user?._id && <Dropdown>
                            <Button aria-label="More options" variant="ghost"><MoreHorizontal className="h-5 w-5" /></Button>
                            <Dropdown.Popover>
                                <Dropdown.Menu>
                                    <Dropdown.Item id="edit-post" textValue="Edit Post" onClick={()=>setIsShowingEdit(true)}><Label>Edit Post</Label></Dropdown.Item>
                                    <Dropdown.Item id="delete-post" textValue="Delete Post" variant="danger" onClick={removePost}><Label>Delete Post</Label></Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown.Popover>
                        </Dropdown>}
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 space-y-4 overflow-y-auto p-4">

                        {isShowingEdit && <EditPost post={post} getPosts={refetch} setIsShowingEdit={setIsShowingEdit} />}

                        {!isShowingEdit && post.body && (
                            <p className="text-[15px] leading-relaxed text-gray-900">
                                {post?.body}
                            </p>
                        )}

                        {/* Shared Post? */}
                        {post?.sharedPost && (
                            <div className="overflow-hidden rounded-xl border border-gray-200">

                                <div className="flex items-center gap-2 p-3">
                                    <img
                                        src={post?.sharedPost.user.photo}
                                        alt={post?.sharedPost.user.name}
                                        className="h-9 w-9 rounded-full object-cover"
                                    />

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-900">
                                            <Link to={`/profile/${post?.sharedPost.user._id}`} className="hover:underline">{post?.sharedPost.user.name}</Link>
                                        </h4>

                                        <p className="text-xs text-gray-500">
                                            @{post?.sharedPost.user.username}
                                        </p>
                                    </div>
                                </div>

                                {post?.sharedPost.body && (
                                    <p className="px-3 pb-3 text-sm text-gray-800">
                                        {post?.sharedPost.body}
                                    </p>
                                )}

                                {post?.sharedPost.image && (
                                    <img
                                        src={post?.sharedPost.image}
                                        alt="Shared post"
                                        className="max-h-80 w-full object-cover"
                                    />
                                )}
                            </div>
                        )}

                        {/* Stats */}
                        <div className="flex items-center justify-between py-2.5 text-sm text-gray-500">

                            <div className="flex items-center gap-1.5">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-white">
                                    <ThumbsUp className="h-3 w-3 fill-white" />
                                </span>

                                <span>{post?.likesCount}</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <span>{post?.commentsCount} comments</span>
                                <span>{post?.sharesCount} shares</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap border-t border-b border-gray-200 py-1">

                            <LikeShare post={post} onChange={refetch} />

                            <button onClick={()=>document.querySelector<HTMLInputElement>('[aria-label="Write a comment"]')?.focus()} className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                                <MessageCircle className="h-5 w-5" />
                                Comment
                            </button>
                        </div>

                        <Comments postId={id!} />
                    </div>
                </div>
            </div>
        </div>
       </>
    );
}
  