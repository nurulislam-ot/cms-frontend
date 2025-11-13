export type GlobalSuccessResponse<T> = {
  message: string
  status: number
  success: true
  data: T
}

export type GlobalErrorResponse = {
  message: string
  success: false
  status: number
  error: {
    code: number
    message: string
  }
}

export type GlobalResponse<T> = GlobalSuccessResponse<T> | GlobalErrorResponse
