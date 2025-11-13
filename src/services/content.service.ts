import { ApiService } from "./api.service"
import type {
  ContentT,
  CreateContentPayload,
  UpdateContentPayload,
} from "@/types/content"

export type SignupPayload = {
  name: string
  email: string
  password: string
}

export type LoginPayload = { email: string; password: string }

class ContentService_ {
  async fetchAllContent() {
    const response = await ApiService.get<ContentT[]>("/contents")
    return response.data
  }

  async fetchContentById(content_id: string) {
    const response = await ApiService.get<ContentT>(`/contents/${content_id}`)
    return response.data
  }

  async fetchContentByUser(user_id: string) {
    const response = await ApiService.get<ContentT[]>(`/contents/user/${user_id}`)
    return response.data
  }

  async createContent(payload: CreateContentPayload) {
    const response = await ApiService.post<ContentT>("/contents", payload, {
      withCredentials: true,
    })
    return response.data
  }

  async updateContent(payload: UpdateContentPayload) {
    const response = await ApiService.put<ContentT>(`/contents`, payload, {
      withCredentials: true,
    })
    return response.data
  }

  async deleteContent(content_id: string) {
    const response = await ApiService.delete<void>(`/contents/${content_id}`, {
      withCredentials: true,
    })
    return response.data
  }
}

export const ContentService = new ContentService_()
