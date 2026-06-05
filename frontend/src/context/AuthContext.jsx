import { createContext, useContext } from 'react'
import { useUser, useAuth as useClerkAuth } from '@clerk/clerk-react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const { user, isLoaded, isSignedIn } = useUser()
  const { signOut, getToken } = useClerkAuth()

  return (
    <AuthContext.Provider value={{ user, isLoaded, isSignedIn, signOut, getToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => useContext(AuthContext)
