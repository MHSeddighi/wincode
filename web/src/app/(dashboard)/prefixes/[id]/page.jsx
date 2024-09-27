import Grid from '@mui/material/Grid'

import PreviewCard from '@/views/apps/prefix/preview/PreviewCard'

const PreviewPage = async ({ params }) => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={12}>
        <PreviewCard id={params.id} />
      </Grid>
    </Grid>
  )
}

export default PreviewPage
