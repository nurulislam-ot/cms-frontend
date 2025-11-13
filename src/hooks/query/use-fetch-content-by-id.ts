import { ContentService } from "@/services/content.service"
import { useQuery } from "@tanstack/react-query"

export default function useFetchContentById(content_id: string) {
  return useQuery({
    queryKey: ["content", content_id],
    queryFn: () => ContentService.fetchContentById(content_id),
    enabled: content_id !== "create",
  })
}
