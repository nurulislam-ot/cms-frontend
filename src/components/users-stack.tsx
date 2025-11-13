import { Link } from "react-router"

import useFetchAllUsers from "@/hooks/query/use-fetch-all-users"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export default function UserStack() {
  const { data: users } = useFetchAllUsers()
  return (
    <ScrollArea>
      <div className='flex gap-3'>
        {users.map((user) => (
          <Link key={user.id} to={`/user/${user.id}`}>
            <div className='flex flex-col items-center'>
              <div className='w-12 h-12 bg-primary text-white rounded-full grid place-items-center'>
                {user.name[0]}
              </div>
              <p>{user.name}</p>
            </div>
          </Link>
        ))}
      </div>
      <ScrollBar orientation='horizontal' />
    </ScrollArea>
  )
}
