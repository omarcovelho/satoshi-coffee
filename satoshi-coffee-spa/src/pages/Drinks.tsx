import { Grid, Typography } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { listDrinks } from '../api/drinks'
import DrinkCard from '../components/DrinkCard'

export default function Drinks() {
  const { data } = useQuery({ queryKey: ['drinks'], queryFn: listDrinks })

  return (
    <>
      <Typography variant="h5" mb={2}>
        Available Drinks
      </Typography>

      <Grid
        container
        spacing={3}
        justifyContent="left"    // 👈 centers all rows
        alignItems="stretch"
        sx={{ mt: 2 }}
      >
        {data?.map((drink) => (
          <Grid
            key={drink.id}
            item
            xs={12}   // 1 per row on mobile
            sm={6}    // 2 per row on small screens
            md={4}    // 3 per row on medium screens
            lg={3}    // 👈 4 per row (12 ÷ 3)
            xl={3}    // 👈 keep 4 on ultrawide screens too
            sx={{
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{ width: 250 }}>
              <DrinkCard drink={drink} />
            </div>
          </Grid>
        ))}
      </Grid>
    </>
  )
}
