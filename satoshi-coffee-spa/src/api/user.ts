import { api } from './client'

export type User = {
  id: string
  email: string
  name?: string
  walletAddress?: string
  createdAt: string
  updatedAt: string
}

// ✅ Fetch current logged user
export async function getUser(): Promise<User> {
  const { data } = await api.get('/users/me')
  return data
}

// ✅ Update user info (name or email)
export async function updateUser(payload: { name?: string; email?: string }) {
  const { data } = await api.patch('/users', payload)
  return data
}

// ✅ Link wallet address to user
export async function linkWallet(payload: { walletAddress: string }) {
  const { data } = await api.patch('/users/wallet', payload)
  return data
}

// ✅ Link wallet address to user
export async function unlinkWallet() {
  const { data } = await api.delete('/users/wallet')
  return data
}
