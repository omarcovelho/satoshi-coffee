import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#C79548' },  // dourado do café
    secondary: { main: '#A64B2A' } // marrom
  },
  typography: {
    fontFamily: 'monospace'
  }
})
