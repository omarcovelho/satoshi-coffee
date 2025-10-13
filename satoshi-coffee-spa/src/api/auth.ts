import { api } from './client'

export async function signIn(username: string, password: string) {
  const { data } = await api.post('/auth/login', { username, password })
  localStorage.setItem('access_token', data.access_token)
  return data
}

export async function signUp(name: string, username: string, password: string) {
  const { data } = await api.post('/auth/register', { name, username, password })
  return data
}
