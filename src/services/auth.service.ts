import { ApiService } from "./api.service"

export type SignupPayload = {
  name: string
  email: string
  password: string
}

export type LoginPayload = { email: string; password: string }

class AuthService_ {
  signup(payload: SignupPayload) {
    return ApiService.post("/auth/signup", payload)
  }

  login(payload: LoginPayload) {
    return ApiService.post(
      "/auth/login",
      {
        email: payload.email,
        password: payload.password,
      },
      { withCredentials: true }
    )
  }

  logout() {
    return ApiService.delete<null>("/auth/logout", { withCredentials: true })
  }
}

export const AuthService = new AuthService_()
