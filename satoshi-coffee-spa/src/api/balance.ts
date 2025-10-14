import { api } from './client'

export type Balance = {
  totalDrinks: number
  redeemedDrinks: number
  availableDrinks: number
  redeemableTokens: number
}

export async function redeemTokens() {
  const { data } = await api.post('/balance/redeem')
  return data
}

export async function getBalance(): Promise<Balance> {
  const { data } = await api.get('/balance')
  return data
}
