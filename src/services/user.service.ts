import { ApiService } from "./api.service"
import type { UserUpdatePayload, UserT } from "@/types/user"

export type SignupPayload = {
  name: string
  email: string
  password: string
}

export type LoginPayload = { email: string; password: string }

class UserService_ {
  async fetchMe() {
    const response = await ApiService.get<UserT>("/users/me", {
      withCredentials: true,
    })
    return response.data
  }

  async updateProfile(payload: UserUpdatePayload) {
    const response = await ApiService.put<UserUpdatePayload>(
      "/users/me",
      payload,
      { withCredentials: true }
    )
    return response.data
  }

  async fetchAllUsers() {
    const response = await ApiService.get<UserT[]>("/users")
    return response.data
  }

  async fetchUserById(user_id: string) {
    const response = await ApiService.get<UserT>(`/users/${user_id}`)
    return response.data
  }
}

export const UserService = new UserService_()
