import { UserService } from "@/services/user.service"
import { useQuery } from "@tanstack/react-query"

export default function useFetchUser(user_id: string) {
  return useQuery({
    initialData: {
      id: "",
      name: "",
      email: "",
      bio: "",
    },
    queryKey: ["user", user_id],
    queryFn: () => UserService.fetchUserById(user_id),
  })
}
