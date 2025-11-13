import { ContentService } from "@/services/content.service"
import { useQuery } from "@tanstack/react-query"

export default function useFetchUserContent(user_id: string) {
  return useQuery({
    initialData: [],
    queryKey: ["user", "content", user_id],
    queryFn: () => ContentService.fetchContentByUser(user_id),
  })
}
