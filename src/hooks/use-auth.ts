import type { UserT } from "@/types/user"
import { useQueryClient } from "@tanstack/react-query"

export default function useAuth() {
  const client = useQueryClient()
  const user = client.getQueryCache().find<UserT>({ queryKey: ["me"] })

  return user?.state.data
}
