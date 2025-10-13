import { Box } from '@mui/material'

export default function CaffeineFace({ value, limit }) {
  const ratio = value / limit

  let image = '/faces/calm.png'
  if (ratio > 0.33 && ratio <= 0.75) image = '/faces/sharp.png'
  else if (ratio > 0.75) image = '/faces/crazy.png'

  return (
    <Box
      sx={{
        width: 56,
        height: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px',      // 👈 adds space between image and box edges
        boxSizing: 'border-box',
      }}
    >
      <img
        src={image}
        alt="Caffeine face"
        style={{
          width: '100%',
          height: '100%',
          imageRendering: 'pixelated',
        }}
      />
    </Box>
  )
}
