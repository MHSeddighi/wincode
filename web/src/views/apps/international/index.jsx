'use client'

import { useCallback, useMemo, useState } from 'react'

import Grid from '@mui/material/Grid'

import InternationalPrefixListTable from './InternationalPrefixListTable'
import InternationalPrefixCard from './InternationalPrefixCard'
import { createParams, parseParams } from '@/utils/request'

const PrefixList = () => {
  const [filters, setFilters] = useState({
    is_active: true,
    document__number__isnull: true
  })

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const [sorting, setSorting] = useState([
    {
      id: 'created_at',
      desc: true,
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
