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

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <PrefixCard filters={filters} onFiltersChange={newFilters => {
          setFilters(newFilters)
          setPagination({ ...pagination, pageIndex: 0 })
        }} />
      </Grid>
      <Grid item xs={12}>
        <PrefixListTable filters={filters} pagination={pagination} setPagination={setPagination} />
      </Grid>
    </Grid>
  )
}

export default PrefixList
