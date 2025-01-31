'use client'

import Grid from '@mui/material/Grid'

import { useTheme } from '@mui/material'

import DocumentListTable from './DocumentListTable'
import DocumentCard from './DocumentCard'
import { useProfile } from '@/hooks/auth'

const DocumentList = () => {
  const { can } = useProfile()
  const theme = useTheme()

  return (
    <Grid container spacing={6}>
      {can('add', 'document') && (
        <Grid item xs={12}>
          <DocumentCard />
        </Grid>
      )}
      <Grid item xs={12}>
        <DocumentListTable />
      </Grid>
    </Grid>
  )
}

export default DocumentList
