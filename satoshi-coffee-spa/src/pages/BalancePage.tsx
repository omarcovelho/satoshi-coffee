import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBalance, redeemTokens } from '../api/balance'
import { enqueueSnackbar } from 'notistack'
import ConfirmDialog from '../components/ConfirmDialog'

export default function BalancePage() {
  const queryClient = useQueryClient()
  const [openConfirm, setOpenConfirm] = useState(false)

  // 🔹 Balance data
  const { data: balance, isLoading, isError } = useQuery({
    queryKey: ['balance'],
    queryFn: getBalance,
  })

  // 🔹 Redeem mutation
  const { mutate: handleRedeem, isPending } = useMutation({
    mutationFn: redeemTokens,
    onSuccess: (data) => {
      enqueueSnackbar(
        `Redeemed ${data.tokensMinted} CoffeeToken(s)! Tx: ${data.txHash.slice(0, 10)}...`,
        { variant: 'success' }
      )
      queryClient.invalidateQueries({ queryKey: ['balance'] })
    },
    onError: (err: any) => {
      enqueueSnackbar(
        err.response?.data?.message || 'Error redeeming tokens',
        { variant: 'error' }
      )
    },
  })

  if (isLoading) return <Typography>Loading...</Typography>
  if (isError || !balance)
    return <Typography color="error">Error loading balance</Typography>

  const { totalDrinks, redeemedDrinks, availableDrinks, redeemableTokens } = balance

  // 🔹 Coffee progress logic
  const progressInCycle = availableDrinks % 5
  const drinksToNextToken = 5 - progressInCycle

  const stats = [
    { label: 'Total Drinks', value: totalDrinks },
    { label: 'Redeemed', value: redeemedDrinks },
    { label: 'Available', value: availableDrinks },
    { label: 'Tokens', value: redeemableTokens },
  ]

  // 🔹 Mock redeem history (replace later with real GET /redeem)
  const mockHistory = [
    {
      id: '1',
      drinksRedeemed: 10,
      tokensMinted: 2,
      txHash: '0xabc123def456...',
      createdAt: '2025-10-10T13:45:00Z',
    },
  ]

  const handleConfirmRedeem = () => {
    setOpenConfirm(false)
    handleRedeem()
  }

  return (
    <Box
      sx={{
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
      }}
    >
      {/* Header */}
      <Box textAlign="center">
        <Typography variant="h4" fontWeight={700}>
          Coffee Balance
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track your daily brews, redemptions, and CoffeeToken progress
        </Typography>
      </Box>

      {/* Stats + Progress Row */}
      <Grid container spacing={3} justifyContent="center" alignItems="stretch" maxWidth="lg">
        {[...stats, { label: 'Progress', value: 'progress' }].map(({ label, value }) => (
          <Grid item xs={12} sm={6} md={2.4} key={label}>
            <Card
              sx={{
                flex: 1,
                textAlign: 'center',
                backgroundColor: '#2E1A13',
                color: '#F5E9DA',
                border: '1px solid #3A241B',
                boxShadow: '0 0 12px rgba(0,0,0,0.4)',
                height: '100%',
                width: '100%',
              }}
            >
              <CardContent
                sx={{
                  py: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                }}
              >
                <Typography variant="subtitle2" color="#C79548" sx={{ mb: 1 }}>
                  {label}
                </Typography>

                {label === 'Progress' ? (
                  <>
                    <Box display="flex" justifyContent="center" gap={0.5} mb={1}>
                      {[...Array(5)].map((_, i) => (
                        <Typography
                          key={i}
                          variant="h6"
                          sx={{
                            opacity: i < progressInCycle ? 1 : 0.2,
                            transform: i < progressInCycle ? 'scale(1.1)' : 'scale(1)',
                            transition: 'all 0.2s',
                            filter: i < progressInCycle ? 'drop-shadow(0 0 4px #C79548)' : 'none',
                          }}
                        >
                          ☕️
                        </Typography>
                      ))}
                    </Box>

                    <Typography
                      variant="caption"
                      sx={{
                        mb: 1,
                        color: drinksToNextToken === 0 ? '#58FF9A' : 'text.secondary',
                      }}
                    >
                      {drinksToNextToken === 0
                        ? 'Token ready!'
                        : `${drinksToNextToken} for next token`}
                    </Typography>

                    <Button
                      variant="contained"
                      size="small"
                      disabled={redeemableTokens === 0 || isPending}
                      onClick={() => setOpenConfirm(true)}
                      sx={{
                        mt: 1,
                        backgroundColor: redeemableTokens ? '#A64B2A' : '#4A3428',
                        '&:hover': {
                          backgroundColor: redeemableTokens ? '#C79548' : '#4A3428',
                        },
                        textTransform: 'none',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        px: 2.5,
                        py: 0.6,
                      }}
                    >
                      {isPending ? 'Redeeming...' : 'Redeem Tokens'}
                    </Button>
                  </>
                ) : (
                  <Typography variant="h5" fontWeight="bold">
                    {value}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        open={openConfirm}
        onClose={setOpenConfirm}
        onConfirm={handleConfirmRedeem}
        title="Confirm Redemption"
        message={`You are about to redeem ${balance.redeemableTokens} CoffeeToken${
          balance.redeemableTokens > 1 ? 's' : ''
        }. Continue?`}
      />

      {/* Redeem History */}
      <Box sx={{ width: '100%', maxWidth: '900px', mt: 6 }}>
        <Typography
          variant="h6"
          color="#C79548"
          sx={{ mb: 2, textAlign: 'center', fontWeight: 600 }}
        >
          Redeem History
        </Typography>

        <TableContainer
          component={Paper}
          sx={{
            backgroundColor: '#2E1A13',
            color: '#F5E9DA',
            border: '1px solid #3A241B',
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#3A241B' }}>
                <TableCell sx={{ color: '#C79548', fontWeight: 600 }}>Date</TableCell>
                <TableCell sx={{ color: '#C79548', fontWeight: 600 }}>Drinks Redeemed</TableCell>
                <TableCell sx={{ color: '#C79548', fontWeight: 600 }}>Tokens Minted</TableCell>
                <TableCell sx={{ color: '#C79548', fontWeight: 600 }}>Tx Hash</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockHistory.map((item) => (
                <TableRow
                  key={item.id}
                  sx={{
                    '&:nth-of-type(even)': { backgroundColor: '#24150E' },
                  }}
                >
                  <TableCell sx={{ color: '#F5E9DA' }}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell sx={{ color: '#F5E9DA' }}>{item.drinksRedeemed}</TableCell>
                  <TableCell sx={{ color: '#F5E9DA' }}>{item.tokensMinted}</TableCell>
                  <TableCell sx={{ color: '#F5E9DA', fontFamily: 'monospace' }}>
                    {item.txHash ? (
                      <span style={{ color: '#58FF9A' }}>{item.txHash.slice(0, 10)}...</span>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  )
}
