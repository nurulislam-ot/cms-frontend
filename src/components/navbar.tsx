import { Link, useNavigate } from "react-router"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import useAuth from "@/hooks/use-auth"
import useLogout from "@/hooks/mutation/use-logout"

export default function Navbar() {
  const user = useAuth()
  const navigate = useNavigate()
  const { mutate: logout } = useLogout({
    onSuccess() {
      navigate("/login")
    },
  })

  return (
    <nav className='h-12 border-b'>
      <div className='container mx-auto flex justify-between items-center h-full'>
        <Link to='/'>
          <h3 className='font-bold text-lg'>CMS BD</h3>
        </Link>
        <div>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <div className='w-8 h-8 grid place-items-center rounded-full bg-amber-500 text-white'>
                  @
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onSelect={() => navigate("/profile")}>
                  My Account
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => logout()}
                  className='text-destructive'
                >
                  Signout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link to='/login' className='underline mr-4'>
                Login
              </Link>
              <Link to='/signup' className='underline'>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
