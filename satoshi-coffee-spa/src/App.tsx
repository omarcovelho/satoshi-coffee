import { Container } from '@mui/material'
import AppBarNav from './components/AppBarNav'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <>
      <AppBarNav />
      <Container sx={{ mt: 3, mb: 4 }}>
        <AppRoutes />
      </Container>
    </>
  )
}
