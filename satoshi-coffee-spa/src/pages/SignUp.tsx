import { Button, Paper, TextField, Typography, Stack } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { signUp } from '../api/auth'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { enqueueSnackbar } = useSnackbar()
  const nav = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      await signUp(name, email, password)
      enqueueSnackbar('Conta criada!', { variant: 'success' })
      nav('/signin')
    } catch (err: any) {
      enqueueSnackbar(err?.response?.data?.message ?? 'Erro ao cadastrar', { variant: 'error' })
    }
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 400, mx: 'auto' }}>
      <Typography variant="h5" mb={2}>Cadastrar</Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="Nome" value={name} onChange={e => setName(e.target.value)} required />
          <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <TextField label="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <Button type="submit" variant="contained">Cadastrar</Button>
        </Stack>
      </form>
    </Paper>
  )
}
