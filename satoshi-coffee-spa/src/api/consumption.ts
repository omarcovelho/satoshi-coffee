import { api } from './client'

export type Consumption = {
  id: string
  drinkName: string
  caffeineMg: number
  consumedAt: string
}

export type PaginatedResponse<T> = {
  total: number
  page: number
  limit: number
  items: T[]
}

export async function consumeDrink(drinkId: string) {
  const { data } = await api.post('/consumption', { drinkId })
  return data
}

export async function listHistory(
  page = 1,
  limit = 10
): Promise<PaginatedResponse<Consumption>> {
  const { data } = await api.get(`/consumption/history?page=${page}&limit=${limit}`)
  return data
}

export async function todayCaffeine(): Promise<{ todayConsumed: number }> {
  const { data } = await api.get('/consumption/today')
  console.log(data);
  return data
}

// 🔹 Get daily caffeine limit
export async function dailyLimit(): Promise<{ dailyLimitMg: number }> {
  const { data } = await api.get('/consumption/daily-limit')
  console.log(data);
  return data
}
