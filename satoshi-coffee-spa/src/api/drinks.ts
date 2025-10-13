import { api } from './client'

export type Drink = { id: string; name: string; caffeineMg: number; image?: string }

export async function listDrinks(): Promise<Drink[]> {
  const { data } = await api.get('/drinks')
  return data
}
