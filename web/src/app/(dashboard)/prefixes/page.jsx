// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import PrefixList from '@/views/apps/prefix/list'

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
