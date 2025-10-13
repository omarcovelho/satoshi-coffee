import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  CardMedia,
  Box,
} from '@mui/material'
import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { useSnackbar } from 'notistack'
import { consumeDrink } from '../api/consumption'
import type { Drink } from '../api/drinks'
import { useQueryClient } from '@tanstack/react-query'
import { todayCaffeine, dailyLimit } from '../api/consumption'

export default function DrinkCard({ drink }: { drink: Drink }) {
  const [open, setOpen] = useState(false)
  const { enqueueSnackbar } = useSnackbar()
  const queryClient = useQueryClient()

  async function handleConfirm() {
    try {
      // 🔹 Get current caffeine + limit before consuming
      const [caffeineData, limitData] = await Promise.all([
        todayCaffeine(),
        dailyLimit(),
      ])

      const today = caffeineData?.todayConsumed ?? 0
      const limit = limitData?.dailyLimitMg ?? 400
      const remaining = limit - today

      // 🔹 Prevent frontend over-limit attempts
      if (drink.caffeineMg > remaining) {
        enqueueSnackbar(
          `⚠️ Daily limit reached! You can only have ${remaining} mg before the limit.`,
          { variant: 'warning' }
        )
        setOpen(false)
        return
      }

      // 🔹 Try consuming the drink
      await consumeDrink(drink.id)

      enqueueSnackbar(`Consumed: ${drink.name} (+${drink.caffeineMg}mg)`, {
        variant: 'success',
      })

      // 🔹 Refresh data instantly
      queryClient.invalidateQueries({ queryKey: ['todayCaffeine'] })
      queryClient.invalidateQueries({ queryKey: ['history'] })
    } catch (err: any) {
      const status = err?.response?.status
      const message = err?.response?.data?.message

      if (status === 400 && message?.toLowerCase().includes('limit')) {
        try {
          // 🔹 Backend says limit reached → recheck latest numbers
          const [caffeineData, limitData] = await Promise.all([
            todayCaffeine(),
            dailyLimit(),
          ])
          const today = caffeineData?.todayConsumed ?? 0
          const limit = limitData?.dailyLimitMg ?? 400
          const remaining = Math.max(limit - today, 0)

          enqueueSnackbar(
            `⚠️ You’ve hit your daily caffeine limit! (${limit} mg total, ${remaining} mg left)`,
            { variant: 'warning' }
          )
        } catch {
          enqueueSnackbar('⚠️ You’ve reached your daily caffeine limit!', {
            variant: 'warning',
          })
        }
      } else {
        enqueueSnackbar('Error consuming drink. Please try again.', {
          variant: 'error',
        })
      }
    } finally {
      setOpen(false)
    }
  }

  const imagePath = `/drinks/${drink.image || 'default.png'}`

  return (
    <>
      <Card
        sx={{
          backgroundColor: '#2E1A13',
          color: '#F5E9DA',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: 360, // 🔹 slightly taller card
          overflow: 'hidden',
          borderRadius: 3,
          boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
        }}
      >
        {/* 🔹 Image area (increased height) */}
        <Box sx={{ height: 220, position: 'relative' }}>
          <CardMedia
            component="img"
            image={imagePath}
            alt={drink.name}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              imageRendering: 'pixelated', // keeps pixel art crisp
              transform: 'translateZ(0)',
              transition: 'transform 0.3s ease',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          />
        </Box>

        {/* 🔹 Info section */}
        <CardContent
          sx={{
            textAlign: 'center',
            py: 1,
            flexGrow: 1,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {drink.name}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            {drink.caffeineMg} mg caffeine
          </Typography>
        </CardContent>

        {/* 🔹 Button */}
        <CardActions sx={{ justifyContent: 'center', pb: 1.5 }}>
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{
              backgroundColor: '#A64B2A',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': { backgroundColor: '#C79548' },
            }}
          >
            Drink
          </Button>
        </CardActions>
      </Card>

      {/* 🔹 Confirmation dialog */}
      <ConfirmDialog
        open={open}
        title="Confirm consumption"
        message={`Consume "${drink.name}"? (+${drink.caffeineMg}mg caffeine)`}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
      />
    </>
  )
}
