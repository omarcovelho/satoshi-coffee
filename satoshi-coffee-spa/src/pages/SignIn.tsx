import { Button, Paper, TextField, Typography, Stack } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { signIn } from '../api/auth'
import { useAuth } from '../context/AuthContext'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { enqueueSnackbar } = useSnackbar()
  const nav = useNavigate()
  const { login } = useAuth()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const data = await signIn(email, password)
      login(data.access_token) // 🔹 atualiza estado global
      enqueueSnackbar('Bem-vindo!', { variant: 'success' })
      nav('/drinks') // 🔹 redireciona
    } catch (err: any) {
      enqueueSnackbar(err?.response?.data?.message ?? 'Erro ao logar', { variant: 'error' })
    }
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 400, mx: 'auto' }}>
      <Typography variant="h5" mb={2}>Entrar</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <TextField label="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <Button type="submit" variant="contained">Entrar</Button>
        </Stack>
      </form>
    </Paper>
  )
}
