import { Toaster } from "sonner"
import { BrowserRouter, Route, Routes } from "react-router"
import { QueryClientProvider } from "@tanstack/react-query"

import Home from "./pages/home"
import UserPage from "./pages/user"
import Profile from "./pages/profile"
import LoginPage from "./pages/login"
import { client } from "./lib/client"
import SignUpPage from "./pages/signup"
import RootLayout from "./layouts/root"
import CreateUpdateContentPage from "./pages/create-update-content"

function App() {
  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <RootLayout>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/signup' element={<SignUpPage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/user/:user_id' element={<UserPage />} />
            <Route path='/post/:content_id' element={<CreateUpdateContentPage />} />
          </Routes>
        </RootLayout>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App
