'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid'

import PrefixListTable from './PrefixListTable'
import PrefixCard from './PrefixCard'

const PrefixList = () => {
  const [filters, setFilters] = useState({
    is_active: true,
    history: false,
    document__number__isnull: true
  })

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const [sorting, setSorting] = useState([
    {
      id: 'created_at',
      desc: true
    }
  ])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <PrefixCard
          showReset={true}
          title='فیلترها'
          filters={filters}
          onFiltersChange={newFilters => {
            setFilters(newFilters)
            setPagination({ ...pagination, pageIndex: 0 })
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <PrefixListTable
          filters={filters}
          pagination={pagination}
          setPagination={setPagination}
          sorting={sorting}
          setSorting={setSorting}
        />
      </Grid>
    </Grid>
  )
}

export default PrefixList
