import Grid from '@mui/material/Grid'

import PrefixList from '@/views/apps/prefix/drafts'

const PrefixApp = async () => {
  return (
    <Grid container>
      <Grid item xs={12}>
        <PrefixList />
      </Grid>
    </Grid>
  )
}

export default PrefixApp
