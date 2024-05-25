// MUI Imports
import Grid from '@mui/material/Grid'

import HomeWidgets from '@/views/pages/home'

const HomePage = async () => {
  return (
    <Grid container>
      <Grid item xs={12}>
        <HomeWidgets />
      </Grid>
    </Grid>
  )
}

export default HomePage
