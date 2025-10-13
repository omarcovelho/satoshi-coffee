import { useEffect, useState } from 'react'

export function useAuth() {
  const [authenticated, setAuthenticated] = useState<boolean>(false)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    setAuthenticated(!!token)
  }, [])

  function logout() {
    localStorage.removeItem('access_token')
    setAuthenticated(false)
    window.location.href = '/signin'
  }

  return { authenticated, logout }
}
