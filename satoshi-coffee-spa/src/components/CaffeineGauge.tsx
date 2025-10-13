import { Box, CircularProgress, Typography } from '@mui/material'

export default function CaffeineGauge({ value, limit }) {
  const percent = Math.min((value / limit) * 100, 100)
  const ratio = value / limit

  const color =
    ratio <= 0.33 ? '#4CAF50' : ratio <= 0.66 ? '#FFC107' : '#F44336'

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant="determinate"
        value={percent}
        size={40}
        thickness={10}
        sx={{
          color,
          backgroundColor: '#3E2723',
          borderRadius: '50%',
        }}
      />
      {/* <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          variant="caption"
          component="div"
          color="#F5E9DA"
          fontWeight={600}
        >
          {Math.round(value)}mg
        </Typography>
      </Box> */}
    </Box>
  )
}
