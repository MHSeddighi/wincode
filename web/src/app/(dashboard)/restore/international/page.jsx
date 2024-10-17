import Grid from '@mui/material/Grid'

import RestoreInternational from '@/views/pages/restore/RestoreInternational'

const RestorePage = async () => {
  return (
    <Grid container>
      <Grid item xs={12}>
        <RestoreInternational />
      </Grid>
    </Grid>
  )
}

export default RestorePage
