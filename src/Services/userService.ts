import { api } from "./api"
import type { UserProfileResponseI } from "../Types/user"

export async function getMyProfile() {
    const data = await api.get<UserProfileResponseI>('/users/profile-data')
    return data
}
export const changePassword = (body: { password: string; newPassword: string }) => api.patch(`/users/change-password`, body)
export const getSuggestions = (limit: number) => api.get(`/users/suggestions?limit=${limit}`)
export const followUser = (id: string) => api.put(`/users/${id}/follow`, {})
export const getUserPosts = (id: string) => api.get(`/users/${id}/posts`)
export const getUserProfile = (id: string) => api.get(`/users/${id}/profile`)
