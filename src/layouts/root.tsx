import Navbar from "@/components/navbar"
import useFetchMe from "@/hooks/query/use-fetch-me"

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  const { isLoading } = useFetchMe()

  if (isLoading) return <div>Loading...</div>
  // if (isLoading === false && !data) return <Navigate to='/login' />

  return (
    <main>
      <Navbar />
      <section className='py-10'>{children}</section>
    </main>
  )
}
