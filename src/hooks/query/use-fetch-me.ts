import { useQuery } from "@tanstack/react-query"

import { UserService } from "@/services/user.service"

export default function useFetchMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: UserService.fetchMe,
    retry: false,
  })
}
