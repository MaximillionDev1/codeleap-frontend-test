import { useState } from 'react'
import { UserProvider } from './context/UserContext'
import SignupModal from './components/SignupModal'
import Home from './pages/Home'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  return (
    <UserProvider>
      {!loggedIn ? (
        <SignupModal onEnter={() => setLoggedIn(true)} />
      ) : (
        <Home />
      )}
    </UserProvider>
  )
}
