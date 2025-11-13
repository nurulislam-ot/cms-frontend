import { User2Icon } from "lucide-react"
import { useParams } from "react-router"

import useFetchUser from "@/hooks/query/use-fetch-user"
import useFetchUserContent from "@/hooks/query/use-fetch-content-by-user"
import Contents from "@/components/contents"

export default function UserPage() {
  const params = useParams<{ user_id: string }>()

  const { data: user } = useFetchUser(params.user_id as string)
  const { data: contents } = useFetchUserContent(params.user_id as string)
  
  return (
    <div className='w-full max-w-md mx-auto rounded-md'>
      <div className='mb-10'>
        <div className='flex items-center gap-4'>
          <div className='p-2 bg-primary text-white rounded-full'>
            <User2Icon size={32} />
          </div>
          <div>
            <h2 className='text-xl'>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>
        </div>
        <p>{user?.bio}</p>
      </div>

      <div>
        <h2 className='font-medium mb-3'>User's Contents</h2>
        <Contents contents={contents} />
      </div>
    </div>
  )
}
