import { useMutation } from "@tanstack/react-query"

import { ContentService } from "@/services/content.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

export default function useDeleteContent({
  onError,
  onSuccess,
}: UseMutationParams) {
  return useMutation({
    mutationKey: ["delete-content"],
    mutationFn: ContentService.deleteContent,
    onError,
    onSuccess,
  })
}
