'use client'

// React Imports
import { useState, useEffect, useMemo } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Chip from '@mui/material/Chip'

// Third-party Imports
import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { useQuery, keepPreviousData } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

// Component Imports
import { toast } from 'react-toastify'

import PagedListTable from '@/components/PagedListTable'

import CustomTextField from '@core/components/mui/TextField'

// Util Imports

// Style Imports
import client from '@/libs/api'

// Column Definitions
const columnHelper = createColumnHelper()

function transformObject(input) {
  const output = {}

  for (const key in input) {
    if (input.hasOwnProperty(key)) {
      if (Array.isArray(input[key])) {
        output[`${key}__in`] = input[key].join(',')
      } else {
        output[key] = input[key]
      }
    }
  }

  return output
}

function createParams(obj) {
  return Object.entries(obj)
    .map(([key, val]) => `${key}=${val}`)
    .join('&')
}

const PrefixListTable = ({ filters }) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const [sorting, setSorting] = useState([])

  const query = useQuery({
    queryKey: ['prefixes', pagination, sorting, filters],
    queryFn: async () => {
      const res = await client.get('/prefixes', {
        params: {
          page: pagination.pageIndex + 1,
          size: pagination.pageSize,
          ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
          ...transformObject(filters)
        }
      })

      return res.data
    },
    placeholderData: keepPreviousData
  })

  const [rowSelection, setRowSelection] = useState({})

  useEffect(() => {
    if (query.error) {
      toast.error('خطا در دریافت اطلاعات')
      console.log(query.error)
    }
  }, [query.error])

  const columns = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <Checkbox
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },
      columnHelper.accessor('document__number', {
        header: 'سند',
        cell: ({ row }) => (
          <div className='flex flex-col'>
            <Typography
              className='font-medium'
              color='primary'
              component={Link}
              href={`/documents/${row.original.document.number}`}
            >{`${row.original.document.number}#`}</Typography>
            <Typography variant='body2'>{digitsEnToFa(row.original.document.created_at)}</Typography>
          </div>
        )
      }),
      columnHelper.accessor('operator', {
        header: 'بهره بردار',
        cell: ({ row }) => <Typography>{row.original.operator}</Typography>
      }),
      columnHelper.accessor('range', {
        header: 'ارقام مشترک',
        enableSorting: false,
        cell: ({ row }) => (
          <Typography>
            <Chip
              label={`${row.original.range_max} - ${row.original.range_min}`}
              color='primary'
              size='small'
              variant='tonal'
            />
          </Typography>
        )
      }),
      columnHelper.accessor('center_name', {
        header: 'مرکز',
        cell: ({ row }) => <Typography>{row.original.center_name}</Typography>
      }),
      columnHelper.accessor('region', {
        header: 'کد استان',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.region || '-')}</Typography>
      }),
      columnHelper.accessor('code', {
        header: 'کد',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.code || '-')}</Typography>
      }),
      columnHelper.accessor('scpc', {
        header: 'SC/PC',
        cell: ({ row }) => <Typography>{row.original.scpc}</Typography>
      }),
      columnHelper.accessor('state', {
        header: 'استان',
        cell: ({ row }) => <Typography>{row.original.state}</Typography>
      }),
      columnHelper.accessor('city', {
        header: 'شهرستان',
        cell: ({ row }) => <Typography>{row.original.city}</Typography>
      }),
      columnHelper.accessor('action', {
        header: 'عملیات',
        cell: ({ row }) => (
          <div className='flex items-center'>
            <IconButton>
              <Link href={`/prefixes/${row.original.id}`} className='flex'>
                <i className='tabler-eye text-[22px] text-textSecondary' />
              </Link>
            </IconButton>
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const table = useReactTable({
    data: query.data?.results ?? [],
    rowCount: query.data?.count,
    columns,
    state: {
      rowSelection,
      pagination,
      sorting
    },
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    manualPagination: true,
    manualSorting: true,
    enableRowSelection: true,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <Card>
      <CardContent className='flex justify-between flex-col items-start md:items-center md:flex-row gap-4'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-2'>
            <Typography className='hidden sm:block'>نمایش</Typography>
            <CustomTextField
              select
              value={table.getState().pagination.pageSize}
              onChange={e => table.setPageSize(Number(e.target.value))}
              className='is-[70px]'
            >
              <MenuItem value='10'>10</MenuItem>
              <MenuItem value='25'>25</MenuItem>
              <MenuItem value='50'>50</MenuItem>
            </CustomTextField>
          </div>
          {/* <CustomTextField
            // value={globalFilter ?? ''}
            // onChange={value => setGlobalFilter(String(value))}
            placeholder='فیلتر بر اساس شماره'
            className='is-[250px]'
          /> */}
        </div>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          <Button
            variant='contained'
            component={Link}
            target='_blank'
            startIcon={<i className='tabler-printer' />}
            href={`/api/prefixes/export?${createParams({
              ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
              ...transformObject(filters)
            })}`}
            className='is-full sm:is-auto'
          >
            دریافت خروجی
          </Button>
        </div>
      </CardContent>
      <PagedListTable table={table} query={query} />
    </Card>
  )
}

export default PrefixListTable
