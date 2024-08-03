'use client'

// MUI Imports
import { useState } from 'react'

import Grid from '@mui/material/Grid'

// Component Imports
import { Typography } from '@mui/material'

import PrefixListTable from './PrefixListTable'
import PrefixCard from './PrefixCard'

const PrefixList = () => {
  const [filters, setFilters] = useState({
    is_active: true,
    document__status: 'confirmed'
  })

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <PrefixCard filters={filters} onFiltersChange={setFilters} />
      </Grid>
      <Grid item xs={12}>
        <PrefixListTable filters={filters} />
      </Grid>
    </Grid>
  )
}

export default PrefixList
