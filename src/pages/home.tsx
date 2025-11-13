import { useNavigate } from "react-router"

import Contents from "@/components/contents"
import { Button } from "@/components/ui/button"
import UserStack from "@/components/users-stack"
import useFetchContent from "@/hooks/query/use-fetch-contents"

export default function Home() {
  const navigate = useNavigate()
  const { data } = useFetchContent()
  const handleCreateContent = () => {
    navigate("/post/create")
  }

  if (!data) return null

  return (
    <div className='w-[500px] mx-auto flex flex-col gap-5'>
      <UserStack />
      <Button variant={"secondary"} onClick={handleCreateContent}>Create Content</Button>
      <Contents contents={data} />
    </div>
  )
}
