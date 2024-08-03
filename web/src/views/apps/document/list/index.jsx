'use client'

// MUI Imports
import Grid from '@mui/material/Grid'

// Component Imports
import { Typography, useTheme } from '@mui/material'

import DocumentListTable from './DocumentListTable'
import DocumentCard from './DocumentCard'
import { useProfile } from '@/hooks/auth'

const DocumentList = () => {
  const { can } = useProfile()
  const theme = useTheme()

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        {can('add', 'document') && <DocumentCard />}
      </Grid>
      <Grid item xs={12}>
        <DocumentListTable />
      </Grid>
    </Grid>
  )
}

export default DocumentList
