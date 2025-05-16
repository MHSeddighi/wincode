'use client'

import { useEffect, useMemo, useState } from 'react'

import Link from 'next/link'

import { usePathname, useRouter } from 'next/navigation'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Chip from '@mui/material/Chip'

import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { toast } from 'react-toastify'

import { CardHeader } from '@mui/material'

import PagedListTable from '@/components/PagedListTable'
import LazyLink from '@/components/LazyLink'
import CustomTextField from '@core/components/mui/TextField'

import { createParams, paramsToString, transformObject } from '@/utils/request'

import client from '@/libs/api'

// Column Definitions
const columnHelper = createColumnHelper()

const PrefixListTable = ({ filters, pagination, setPagination, sorting, setSorting }) => {
  const router = useRouter()
  const pathname = usePathname()

  const query = useQuery({
    queryKey: ['prefixes', pagination, sorting, filters],
    queryFn: async () => {
      const res = await client.get('/prefixes', {
        params: createParams(pagination, sorting, filters)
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
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return (
            <div className='flex flex-col'>
              <Typography
                className='font-medium'
                color='primary'
                component={Link}
                href={`/documents/${row.original.document.number}`}
                sx={style}
              >{`${row.original.document.number}#`}</Typography>
              <Typography variant='body2' sx={style}>
                {digitsEnToFa(row.original.document.created_at)}
              </Typography>
            </div>
          )
        }
      }),
      columnHelper.accessor('operator', {
        header: 'بهره بردار',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{row.original.operator}</Typography>
        }
      }),
      columnHelper.accessor('range', {
        header: 'طول ارقام',
        enableSorting: false,
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6 }
          const chipColor = isActive ? 'primary' : 'default'

          return (
            <Typography sx={isActive ? {} : { color: 'text.disabled' }}>
              <Chip
                label={`${row.original.range_max} - ${row.original.range_min}`}
                color={chipColor}
                size='medium'
                variant='outlined'
                sx={style}
              />
            </Typography>
          )
        }
      }),
      columnHelper.accessor('center_name', {
        header: 'مرکز',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{row.original.center_name}</Typography>
        }
      }),
      columnHelper.accessor('region', {
        header: 'کد استان',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{digitsEnToFa(row.original.region || '-')}</Typography>
        }
      }),
      columnHelper.accessor('code', {
        header: 'کد',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{digitsEnToFa(row.original.code || '-')}</Typography>
        }
      }),
      columnHelper.accessor('scpc', {
        header: 'SC/PC',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{row.original.scpc}</Typography>
        }
      }),
      columnHelper.accessor('state', {
        header: 'استان',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{row.original.state}</Typography>
        }
      }),
      columnHelper.accessor('city', {
        header: 'شهرستان',
        cell: ({ row }) => {
          const isActive = row.original.is_active
          const style = isActive ? {} : { opacity: 0.6, color: 'text.disabled' }

          return <Typography sx={style}>{row.original.city}</Typography>
        }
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
    <Card
      className=''
      sx={{
        boxShadow: 'none',
        background: 'none',
        background: 'radial-gradient(circle, var(--mui-palette-background-paper) 80%, transparent 100%)'
      }}
    >
      <CardContent className='flex justify-between flex-col items-start md:items-center md:flex-row gap-4 p-0 mb-5'>
        <Typography className='text-xl' sx={{ fontWeight: '600' }}>
          لیست پیش شماره های معتبر
        </Typography>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          <Button
            variant='contained'
            component={LazyLink}
            color='primary'
            target='_blank'
            startIcon={<i className='tabler-printer' />}
            href={`/api/prefixes/export?${paramsToString({
              ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
              ...transformObject(filters)
            })}`}
            className='is-full sm:is-auto rounded-4xl'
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
