import { UserService } from "@/services/user.service"
import { useQuery } from "@tanstack/react-query"

export default function useFetchAllUsers() {
  return useQuery({
    initialData: [],
    queryKey: ["users"],
    queryFn: UserService.fetchAllUsers,
  })
}
