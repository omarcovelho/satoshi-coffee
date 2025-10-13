import { Box, Typography } from '@mui/material'

export default function Home() {
  return (
    <Box textAlign="center" mt={5}>
      <Typography variant="h3" gutterBottom>Satoshi Coffee</Typography>
      <Typography variant="body1" color="text.secondary">
        Seu painel para acompanhar o consumo de café e tokens ☕⚡
      </Typography>
    </Box>
  )
}
