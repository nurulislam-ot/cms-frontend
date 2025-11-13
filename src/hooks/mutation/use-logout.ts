import { useNavigate } from "react-router"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { AuthService } from "@/services/auth.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

function useLogout({ onError }: UseMutationParams) {
  const navigate = useNavigate()
  const client = useQueryClient()
  return useMutation({
    mutationKey: ["logout"],
    mutationFn: AuthService.logout,
    onSuccess: () => {
      client.setQueryData(["me"], null)
      navigate("/")
    },
    onError,
  })
}

export default useLogout
