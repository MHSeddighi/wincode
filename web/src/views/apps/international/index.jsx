'use client'

import { useCallback, useMemo, useState } from 'react'

import Grid from '@mui/material/Grid'

import InternationalPrefixListTable from './InternationalPrefixListTable'
import InternationalPrefixCard from './InternationalPrefixCard'

const PrefixList = () => {
  const [filters, setFilters] = useState({
  })

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const [sorting, setSorting] = useState([
    {
      id: 'zone',
      desc: false,
    },
    {
      id: 'region',
      desc: false,
    }
  ])

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <InternationalPrefixCard
          title='فیلترها'
          filters={filters}
          onFiltersChange={newFilters => {
            setFilters(newFilters)
            setPagination({ ...pagination, pageIndex: 0 })
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <InternationalPrefixListTable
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
