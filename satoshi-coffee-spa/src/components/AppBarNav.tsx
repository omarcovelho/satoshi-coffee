import { AppBar, Toolbar, Typography, Button, Box, Tooltip } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import { todayCaffeine, dailyLimit } from '../api/consumption'
import CaffeineFace from './CaffeineFace'

export default function AppBarNav() {
  const nav = useNavigate()
  const { authenticated, logout } = useAuth()

  // 🔹 Fetch caffeine data
  const { data: caffeine } = useQuery({
    queryKey: ['todayCaffeine'],
    queryFn: todayCaffeine,
    enabled: authenticated, // only fetch when logged in
  })

  const { data: limitData } = useQuery({
    queryKey: ['dailyLimit'],
    queryFn: dailyLimit,
    enabled: authenticated,
  })

  const today = caffeine?.todayConsumed ?? 0
  const limit = limitData?.dailyLimitMg ?? 400

  const isActive = (path: string) => location.pathname.startsWith(path)

  return (
    <AppBar position="static" sx={{ backgroundColor: '#2E1A13' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* 🔹 Left: App name */}
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            color: '#F5E9DA',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Satoshi Coffee
        </Typography>

        {authenticated && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* 🔹 Today summary */}
            <Typography
              variant="body1"
              sx={{ color: '#F5E9DA', fontWeight: 500 }}
            >
              Today: <strong>{today}</strong> / {limit} mg
            </Typography>

            {/* 🔹 Clickable CaffeineFace */}
            <Tooltip title="View Profile" arrow>
              <Box
                onClick={() => nav('/profile')}
                sx={{
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, filter 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                    filter: 'drop-shadow(0 0 6px #C79548)',
                  },
                }}
              >
                <CaffeineFace value={today} limit={limit} />
              </Box>
            </Tooltip>
          </Box>
        )}

        {/* 🔹 Right: navigation buttons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {authenticated ? (
            <>
              <Button
                color="inherit"
                onClick={() => nav('/drinks')}
                sx={{
                  borderBottom: isActive('/drinks')
                    ? '2px solid #C79548'
                    : '2px solid transparent',
                  borderRadius: 0,
                  color: isActive('/drinks') ? '#C79548' : '#F5E9DA',
                  transition: 'all 0.2s ease',
                }}
              >
                Drinks
              </Button>
              <Button
                color="inherit"
                onClick={() => nav('/balance')}
                sx={{
                  borderBottom: isActive('/balance')
                    ? '2px solid #C79548'
                    : '2px solid transparent',
                  borderRadius: 0,
                  color: isActive('/balance') ? '#C79548' : '#F5E9DA',
                  transition: 'all 0.2s ease',
                }}
              >
                Balance
              </Button>
              <Button
                color="inherit"
                onClick={() => nav('/history')}
                sx={{
                  borderBottom: isActive('/history')
                    ? '2px solid #C79548'
                    : '2px solid transparent',
                  borderRadius: 0,
                  color: isActive('/history') ? '#C79548' : '#F5E9DA',
                  transition: 'all 0.2s ease',
                }}
              >
                History
              </Button>
              <Button color="inherit" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                onClick={() => nav('/signin')}
                sx={{
                  borderBottom: isActive('/signin')
                    ? '2px solid #C79548'
                    : '2px solid transparent',
                  borderRadius: 0,
                  color: isActive('/signin') ? '#C79548' : '#F5E9DA',
                  transition: 'all 0.2s ease',
                }}
              >
                Sign In
              </Button>
              <Button
                color="inherit"
                onClick={() => nav('/signup')}
                sx={{
                  borderBottom: isActive('/signup')
                    ? '2px solid #C79548'
                    : '2px solid transparent',
                  borderRadius: 0,
                  color: isActive('/signup') ? '#C79548' : '#F5E9DA',
                  transition: 'all 0.2s ease',
                }}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  )
}
