import { useNavigate } from "react-router"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { AuthService } from "@/services/auth.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

function useSignup({ onError }: UseMutationParams) {
  const navigate = useNavigate()
  const client = useQueryClient()
  return useMutation({
    mutationKey: ["signup"],
    mutationFn: AuthService.signup,
    onSuccess(user) {
      navigate("/")
      client.setQueryData(["me"], user.data)
    },
    onError,
  })
}

export default useSignup
