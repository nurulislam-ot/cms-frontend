import { useMutation, useQueryClient } from "@tanstack/react-query"

import { AuthService } from "@/services/auth.service"
import type { UseMutationParams } from "@/types/use-mutation-params"
import { useNavigate } from "react-router"

function useLogin({ onError }: UseMutationParams) {
  const navigate = useNavigate()
  const client = useQueryClient()

  return useMutation({
    mutationKey: ["login"],
    mutationFn: AuthService.login,
    onSuccess(user) {
      navigate("/profile")
      client.setQueryData(["me"], user.data)
    },
    onError,
  })
}

export default useLogin
