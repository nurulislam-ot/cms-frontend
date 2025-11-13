import { toast } from "sonner"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { UserService } from "@/services/user.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

function useUpdateProfile({ onError }: UseMutationParams) {
  const client = useQueryClient()
  return useMutation({
    mutationKey: ["update-profile"],
    mutationFn: UserService.updateProfile,
    onSuccess() {
      client.invalidateQueries({ queryKey: ["me"] })
      toast.success("Profile updated successfully")
    },
    onError,
  })
}

export default useUpdateProfile
