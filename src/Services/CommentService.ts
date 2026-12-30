import { api } from "./api"
import type { CommentI } from "../Types/posts";

export async function getAllPostsComments(id: string) {
  const all: CommentI[] = []
  let page: number | undefined = 1
  while (page) {
    const res: any = await api.get(`/posts/${id}/comments?page=${page}&limit=50`)
    all.push(...res.data.data.comments)
    page = res.data.meta?.pagination?.nextPage
  }
  return all
}
const toForm = (content: string) => { const f = new FormData(); f.append('content', content); return f }
export const createComment = (postId: string, content: string) => api.post(`/posts/${postId}/comments`, toForm(content))
export const updateComment = (postId: string, id: string, content: string) => api.put(`/posts/${postId}/comments/${id}`, toForm(content))
export const deleteComment = (postId: string, id: string) => api.delete(`/posts/${postId}/comments/${id}`)
