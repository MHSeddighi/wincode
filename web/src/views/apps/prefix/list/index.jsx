'use client'

import { useCallback, useMemo } from 'react'

import Grid from '@mui/material/Grid'

import PrefixListTable from './PrefixListTable'
import PrefixCard from './PrefixCard'
import useQueryParams from '@/libs/query'
import { createParams, parseParams } from '@/utils/request'

const PrefixList = () => {
  const [params, setParams] = useQueryParams(
    createParams(
      {
        pageIndex: 0,
        pageSize: 10
      },
      [],
      {
        is_active: true,
        history: false,
        document__status: 'confirmed',
        document__number__isnull: false
      }
    )
  )

  const [filters, setFilters] = [
    useMemo(() => parseParams(params).filters, [params]),
    useCallback(
      newFilters => {
        setParams(oldParams => {
          const old = parseParams(oldParams)

          return createParams(
            old.pagination,
            old.sorting,
            newFilters instanceof Function ? newFilters(old.filters) : newFilters
          )
        })
      },
      [setParams]
    )
  ]

  const [pagination, setPagination] = [
    useMemo(() => parseParams(params).pagination, [params]),
    useCallback(
      newPagination => {
        setParams(oldParams => {
          const old = parseParams(oldParams)

          return createParams(
            newPagination instanceof Function ? newPagination(old.pagination) : newPagination,
            old.sorting,
            old.filters
          )
        })
      },
      [setParams]
    )
  ]

  const [sorting, setSorting] = [
    useMemo(() => parseParams(params).sorting, [params]),
    useCallback(
      newSorting => {
        setParams(oldParams => {
          const old = parseParams(oldParams)

          return createParams(
            old.pagination,
            newSorting instanceof Function ? newSorting(old.sorting) : newSorting,
            old.filters
          )
        })
      },
      [setParams]
    )
  ]

  return (
    <Grid container spacing={6} >
      <Grid item xs={12}>
        <PrefixCard
          showReset={true}
          from='prefixes'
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
