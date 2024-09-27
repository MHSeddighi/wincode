import Grid from '@mui/material/Grid'

import RestoreInput from '@/views/pages/restore'

const RestorePage = async () => {
  return (
    <Grid container>
      <Grid item xs={12}>
        <RestoreInput />
      </Grid>
    </Grid>
  )
}

export default RestorePage
