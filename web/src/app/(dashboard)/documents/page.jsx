import Grid from '@mui/material/Grid'

import DocumentList from '@/views/apps/document/list'

const DocumentApp = async () => {
  return (
    <Grid container>
      <Grid item xs={12}>
        <DocumentList />
      </Grid>
    </Grid>
  )
}

export default DocumentApp
