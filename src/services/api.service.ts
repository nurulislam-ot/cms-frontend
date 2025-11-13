import { toast } from "sonner"
import { isAxiosError, type AxiosRequestConfig } from "axios"

import type {
  GlobalErrorResponse,
  GlobalResponse,
  GlobalSuccessResponse,
} from "@/types/response"
import api from "@/utils/axios"

class ApiService_ {
  async get<T>(
    url: string,
    options?: AxiosRequestConfig
  ): Promise<GlobalSuccessResponse<T>> {
    try {
      const response = await api.get<GlobalResponse<T>>(url, {
        ...options,
      })
      if (response.data.success === false) {
        throw new Error(response.data.message)
      }
      return response.data
    } catch (error) {
      if (isAxiosError<GlobalErrorResponse>(error)) {
        toast.error(error.response?.data.message || error.message)
      } else if (error instanceof Error) {
        toast.error(error.message)
      }
      throw error
    }
  }

  async post<R, P = unknown>(
    url: string,
    payload?: P,
    options?: AxiosRequestConfig
  ): Promise<GlobalSuccessResponse<R>> {
    try {
      const response = await api.post<GlobalResponse<R>>(url, payload, options)

      if (response.data.success === false) {
        throw new Error(response.data.message || "Unknown error occurred")
      }
      return response.data
    } catch (error) {
      console.error("Error posting data:", error)
      if (isAxiosError<GlobalErrorResponse>(error)) {
        toast.error(error.response?.data.message || error.message)
      } else if (error instanceof Error) {
        toast.error(error.message)
      }
      throw error
    }
  }

  async put<R, P = unknown>(
    url: string,
    payload?: P,
    options?: AxiosRequestConfig
  ): Promise<GlobalSuccessResponse<R>> {
    try {
      const response = await api.put<GlobalResponse<R>>(url, payload, options)

      if (response.data.success === false) {
        throw new Error(response.data.message || "Unknown error occurred")
      }
      return response.data
    } catch (error) {
      console.error("Error putting data:", error)
      throw error
    }
  }

  async delete<R>(
    url: string,
    options?: AxiosRequestConfig
  ): Promise<GlobalSuccessResponse<R>> {
    try {
      const response = await api.delete<GlobalResponse<R>>(url, options)

      if (response.data.success === false) {
        throw new Error(response.data.message || "Unknown error occurred")
      }
      return response.data
    } catch (error) {
      console.error("Error deleting data:", error)
      throw error
    }
  }
}

export const ApiService = new ApiService_()
