// Next Imports
import { redirect } from 'next/navigation'

import Grid from '@mui/material/Grid'

// Component Imports
import PreviewCard from '@/views/apps/document/preview/PreviewCard'
import PreviewActions from '@/views/apps/document/preview/PreviewActions'

const PreviewPage = async ({ params }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={9}>
        <PreviewCard number={params.number} />
      </Grid>
      <Grid item xs={12} md={3}>
        <PreviewActions number={params.number} />
      </Grid>
    </Grid>
  )
}

export default PreviewPage
