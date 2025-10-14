import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Divider,
  Avatar,
  Tabs,
  Tab,
  Fade,
  Paper,
  Alert,
} from '@mui/material'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getUser, updateUser, linkWallet, unlinkWallet } from '../api/user'
import { useState, useEffect } from 'react'
import { enqueueSnackbar } from 'notistack'
import ConfirmDialog from '../components/ConfirmDialog'

export default function UserProfile() {
  const queryClient = useQueryClient()

  // 🔹 Fetch user data
  const { data: user, isLoading } = useQuery({
    queryKey: ['userProfile'],
    queryFn: getUser,
  })

  const [tab, setTab] = useState(0)
  const [form, setForm] = useState({ name: '', email: '' })
  const [hasMetaMask, setHasMetaMask] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  // 🔹 Confirmation dialog
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmType, setConfirmType] = useState<'change' | 'remove' | null>(
    null
  )
  const [pendingAddress, setPendingAddress] = useState<string | null>(null)

  // 🔹 Prefill user info and detect MetaMask
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        email: user.email || '',
      })
    }
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      setHasMetaMask(true)
    }
  }, [user])

  // 🔹 Mutations
  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      enqueueSnackbar('Profile updated successfully', { variant: 'success' })
      queryClient.invalidateQueries({ queryKey: ['userProfile'] })
    },
    onError: () =>
      enqueueSnackbar('Error updating profile', { variant: 'error' }),
  })

  const linkWalletMutation = useMutation({
    mutationFn: linkWallet,
    onSuccess: () => {
      enqueueSnackbar('Wallet linked successfully', { variant: 'success' })
      queryClient.invalidateQueries({ queryKey: ['userProfile'] })
    },
    onError: () =>
      enqueueSnackbar('Error linking wallet', { variant: 'error' }),
  })

  const unlinkWalletMutation = useMutation({
    mutationFn: unlinkWallet,
    onSuccess: () => {
      enqueueSnackbar('Wallet removed successfully', { variant: 'success' })
      queryClient.invalidateQueries({ queryKey: ['userProfile'] })
    },
    onError: () =>
      enqueueSnackbar('Error removing wallet', { variant: 'error' }),
  })

  if (isLoading) return <Typography>Loading...</Typography>
  if (!user) return <Typography color="error">User not found</Typography>

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
    updateMutation.mutate({ name: form.name, email: form.email })
  }

  // 🔹 Connect MetaMask
  const handleConnectWallet = async () => {
    if (!hasMetaMask) return
    setIsConnecting(true)
    try {
      const { ethereum } = window as any
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' })
      const address = accounts[0]
      if (address) {
        await linkWalletMutation.mutateAsync({ walletAddress: address })
      }
    } catch (err: any) {
      enqueueSnackbar(err.message || 'Failed to connect wallet', {
        variant: 'error',
      })
    } finally {
      setIsConnecting(false)
    }
  }

  // 🔹 Request new wallet and open confirm dialog
  const handleChangeWallet = async () => {
    if (!hasMetaMask) return
    setIsConnecting(true)
    try {
      const { ethereum } = window as any
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' })
      const address = accounts[0]
      if (!address) return

      setPendingAddress(address)
      setConfirmType('change')
      setConfirmOpen(true)
    } catch (err: any) {
      enqueueSnackbar(err.message || 'Failed to switch wallet', {
        variant: 'error',
      })
    } finally {
      setIsConnecting(false)
    }
  }

  // 🔹 Handle wallet removal
  const handleRemoveWallet = () => {
    setConfirmType('remove')
    setConfirmOpen(true)
  }

  // 🔹 Confirm actions
  const confirmAction = async () => {
    setConfirmOpen(false)

    if (confirmType === 'change' && pendingAddress) {
      await linkWalletMutation.mutateAsync({ walletAddress: pendingAddress })
      setPendingAddress(null)
    } else if (confirmType === 'remove') {
      await unlinkWalletMutation.mutateAsync()
    }

    setConfirmType(null)
  }

  return (
    <Box sx={{ px: 4, py: 5, display: 'flex', flexDirection: 'column', gap: 4 }}>
      {/* === Header Summary === */}
      <Paper
        elevation={4}
        sx={{
          backgroundColor: '#2E1A13',
          color: '#F5E9DA',
          border: '1px solid #3A241B',
          p: 4,
          borderRadius: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 3,
        }}
      >
        <Avatar
          sx={{
            bgcolor: '#C79548',
            width: 80,
            height: 80,
            fontSize: '2rem',
            fontWeight: 700,
          }}
        >
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" fontWeight={600}>
            {user.name || 'Unnamed User'}
          </Typography>
          <Typography variant="body1" color="#B4A79B">
            {user.email}
          </Typography>

          <Divider sx={{ my: 2, borderColor: '#3A241B' }} />

          <Typography variant="body2" color="#C79548">
            Wallet Address
          </Typography>
          {user.walletAddress ? (
            <Typography
              variant="body1"
              sx={{ color: '#58FF9A', fontFamily: 'monospace' }}
            >
              {user.walletAddress}
            </Typography>
          ) : (
            <Typography variant="body1" color="#B4A79B">
              No wallet linked
            </Typography>
          )}
        </Box>
      </Paper>

      {/* === Tabs === */}
      <Card
        sx={{
          backgroundColor: '#1B0F0A',
          color: '#F5E9DA',
          border: '1px solid #3A241B',
          boxShadow: '0 0 12px rgba(0,0,0,0.5)',
          borderRadius: 3,
        }}
      >
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          textColor="inherit"
          TabIndicatorProps={{
            style: { backgroundColor: '#C79548' },
          }}
          sx={{
            borderBottom: '1px solid #3A241B',
            '.MuiTab-root': { textTransform: 'none', fontWeight: 600 },
          }}
        >
          <Tab label="Edit Profile" />
          <Tab label="Wallet" />
        </Tabs>

        <CardContent sx={{ px: 4, py: 3 }}>
          {/* === Tab 1: Edit Profile === */}
          {tab === 0 && (
            <Fade in>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    variant="outlined"
                    size="small"
                    value={form.name}
                    onChange={handleChange}
                    sx={{
                      input: { color: '#F5E9DA' },
                      label: { color: '#B4A79B' },
                      '& .MuiOutlinedInput-root fieldset': {
                        borderColor: '#3A241B',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    variant="outlined"
                    size="small"
                    value={form.email}
                    onChange={handleChange}
                    sx={{
                      input: { color: '#F5E9DA' },
                      label: { color: '#B4A79B' },
                      '& .MuiOutlinedInput-root fieldset': {
                        borderColor: '#3A241B',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    onClick={handleSave}
                    disabled={updateMutation.isPending}
                    sx={{
                      backgroundColor: '#A64B2A',
                      '&:hover': { backgroundColor: '#C79548' },
                      textTransform: 'none',
                      px: 4,
                      mt: 2,
                    }}
                  >
                    Save Changes
                  </Button>
                </Grid>
              </Grid>
            </Fade>
          )}

          {/* === Tab 2: Wallet === */}
          {tab === 1 && (
            <Fade in>
              <Box>
                {!hasMetaMask ? (
                  <Alert
                    severity="warning"
                    sx={{ backgroundColor: '#3A241B', color: '#F5E9DA' }}
                  >
                    MetaMask not detected. Please install it from{' '}
                    <a
                      href="https://metamask.io/download/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#58FF9A' }}
                    >
                      metamask.io
                    </a>
                  </Alert>
                ) : user.walletAddress ? (
                  <>
                    <Typography
                      variant="body1"
                      sx={{ color: '#58FF9A', mb: 2 }}
                    >
                      Linked Wallet:
                      <br />
                      <span style={{ fontFamily: 'monospace' }}>
                        {user.walletAddress}
                      </span>
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Button
                        variant="outlined"
                        onClick={handleChangeWallet}
                        disabled={isConnecting || linkWalletMutation.isPending}
                        sx={{
                          borderColor: '#C79548',
                          color: '#C79548',
                          '&:hover': {
                            borderColor: '#58FF9A',
                            color: '#58FF9A',
                          },
                          textTransform: 'none',
                        }}
                      >
                        Change Wallet
                      </Button>

                      <Button
                        variant="outlined"
                        color="error"
                        onClick={handleRemoveWallet}
                        disabled={linkWalletMutation.isPending}
                        sx={{
                          borderColor: '#A64B2A',
                          color: '#A64B2A',
                          '&:hover': {
                            borderColor: '#FF7A7A',
                            color: '#FF7A7A',
                          },
                          textTransform: 'none',
                        }}
                      >
                        Remove Wallet
                      </Button>
                    </Box>
                  </>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleConnectWallet}
                    disabled={isConnecting || linkWalletMutation.isPending}
                    sx={{
                      backgroundColor: '#A64B2A',
                      '&:hover': { backgroundColor: '#C79548' },
                      textTransform: 'none',
                      px: 4,
                      mt: 2,
                    }}
                  >
                    {isConnecting ? 'Connecting...' : 'Connect with MetaMask'}
                  </Button>
                )}
              </Box>
            </Fade>
          )}
        </CardContent>
      </Card>

      {/* 🔹 Confirmation Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        title={
          confirmType === 'remove'
            ? 'Remove Linked Wallet'
            : 'Change Linked Wallet'
        }
        message={
          confirmType === 'remove'
            ? 'You are about to unlink your wallet from this account.\n\nProceed?'
            : `You are about to link a new wallet:\n\n${pendingAddress}\n\nProceed?`
        }
        onConfirm={confirmAction}
        onCancel={() => {
          setConfirmOpen(false)
          setPendingAddress(null)
          setConfirmType(null)
        }}
      />
    </Box>
  )
}
