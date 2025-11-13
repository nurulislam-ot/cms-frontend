import { useMutation } from "@tanstack/react-query"

import { ContentService } from "@/services/content.service"
import type { UseMutationParams } from "@/types/use-mutation-params"

export default function useUpdateContent({
  onError,
  onSuccess,
}: UseMutationParams) {
  return useMutation({
    mutationKey: ["update-content"],
    mutationFn: ContentService.updateContent,
    onError,
    onSuccess,
  })
}
