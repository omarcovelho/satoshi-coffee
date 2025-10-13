import { createContext, useContext, useEffect, useState } from 'react'

type AuthContextType = {
  authenticated: boolean
  login: (token: string) => void
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  // Load token from localStorage on first mount
  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      setAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = (token: string) => {
    localStorage.setItem('access_token', token)
    setAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    setAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ authenticated, login, logout, loading }}>
      {!loading && children} {/* 👈 Wait until we know auth state */}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
