'use client'

// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import DocumentListTable from './DocumentListTable'
import DocumentCard from './DocumentCard'

const DocumentList = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <DocumentCard />
      </Grid>
      <Grid item xs={12}>
        <DocumentListTable />
      </Grid>
    </Grid>
  )
}

export default DocumentList
