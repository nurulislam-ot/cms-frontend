import { ContentService } from "@/services/content.service"
import { useQuery } from "@tanstack/react-query"

export default function useFetchPost() {
  return useQuery({
    initialData: [],
    queryKey: ["contents"],
    queryFn: ContentService.fetchAllContent,
  })
}
