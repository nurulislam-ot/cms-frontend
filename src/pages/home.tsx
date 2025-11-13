import Contents from "@/components/contents"
import UserStack from "@/components/users-stack"
import useFetchContent from "@/hooks/query/use-fetch-contents"

export default function Home() {
  const { data } = useFetchContent()

  if (!data) return null

  return (
    <div className='w-[500px] mx-auto flex flex-col gap-5'>
      <UserStack />
      <Contents contents={data} />
    </div>
  )
}
