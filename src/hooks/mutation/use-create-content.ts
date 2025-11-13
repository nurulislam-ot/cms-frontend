import { useMutation } from "@tanstack/react-query"

import { ContentService } from "@/services/content.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

export default function useCreateContent({
  onError,
  onSuccess,
}: UseMutationParams) {
  return useMutation({
    mutationKey: ["create-content"],
    mutationFn: ContentService.createContent,
    onError,
    onSuccess,
  })
}
