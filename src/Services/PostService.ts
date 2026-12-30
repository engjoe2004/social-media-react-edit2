import type { PostsResponseI } from "../Types/posts";
import { api } from "./api";

export const getAllPosts = (page = 1) => api.get<PostsResponseI>("/posts", { params: { page, limit: 20 } })
export const getSinglePost = (id: string) => api.get(`/posts/${id}`)
export const creatPost = (formData: FormData) => api.post<PostsResponseI>("/posts", formData)
export const updatePost = (id: string, formData: FormData) => api.put<PostsResponseI>(`/posts/${id}`, formData)
export const deletePost = (id: string) => api.delete(`/posts/${id}`)
export const getFollowingPosts = () => api.get("/posts/feed", { params: { only: "following", limit: 50 } })
export const getSavedPosts = () => api.get("/users/bookmarks")
export const toggleBookmark = (id: string) => api.put(`/posts/${id}/bookmark`, {})
export const toggleLike = (id: string) => api.put(`/posts/${id}/like`, {})
export const sharePost = (id: string, body: string) => api.post(`/posts/${id}/share`, body ? { body } : {})
