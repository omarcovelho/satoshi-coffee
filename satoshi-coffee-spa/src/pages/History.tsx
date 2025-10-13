import { useQuery } from '@tanstack/react-query'
import { listHistory, todayCaffeine, dailyLimit } from '../api/consumption'
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Box,
  CircularProgress,
  Pagination,
  LinearProgress,
} from '@mui/material'
import { useState } from 'react'

// 🔹 Color logic for caffeine levels
function getCaffeineColor(consumedMg: number, limitMg = 400): string {
    console.log(consumedMg, limitMg);
  const ratio = consumedMg / limitMg
  if (ratio <= 0.25) return '#4CAF50' // green
  if (ratio <= 0.5) return '#FFC107'  // yellow
  if (ratio <= 0.75) return '#FF9800' // orange
  if (ratio <= 1) return '#F44336'    // red
  return '#9E9E9E'                    // gray
}

export default function History() {
  const [page, setPage] = useState(1)
  const limit = 10

  const { data: historyData, isLoading } = useQuery({
    queryKey: ['history', page],
    queryFn: () => listHistory(page, limit),
  })

  const { data: caffeine } = useQuery({
    queryKey: ['todayCaffeine'],
    queryFn: todayCaffeine,
  })

  const { data: limitData } = useQuery({
    queryKey: ['dailyLimit'],
    queryFn: dailyLimit,
  })

  if (isLoading) return <CircularProgress />

  const todayConsumed = caffeine?.todayConsumed ?? 0
  const dailyLimitMg = limitData?.dailyLimitMg ?? 0
  const percent = Math.min((todayConsumed / dailyLimitMg) * 100, 100)
  const color = getCaffeineColor(todayConsumed, dailyLimitMg)

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        History
      </Typography>

      <List>
        {historyData?.items.map((h) => (
          <ListItem key={h.id}>
            <ListItemText
              primary={`${h.drinkName} (+${h.caffeineMg}mg)`}
              secondary={new Date(h.consumedAt).toLocaleString()}
            />
          </ListItem>
        ))}
      </List>

      {/* 🔹 Pagination */}
      {historyData && historyData.total > limit && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={Math.ceil(historyData.total / limit)}
            page={page}
            onChange={(_, newPage) => setPage(newPage)}
            color="primary"
          />
        </Box>
      )}
    </Box>
  )
}
