'use client'

import { useEffect, useMemo, useState } from 'react'

import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'

import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { toast } from 'react-toastify'

import PagedListTable from '@/components/PagedListTable'

import client from '@/libs/api'

import Logo from '@components/layout/shared/Logo'
import CustomAvatar from '@/@core/components/mui/Avatar'

const columnHelper = createColumnHelper()

const PreviewCard = ({ id }) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 20
  })

  const [sorting, setSorting] = useState([
    {
      id: 'document__number',
      desc: true
    }
  ])

  const { data } = useQuery({
    queryKey: ['prefixes', id],
    queryFn: async () => {
      const res = await client.get(`/prefixes/${id}`)

      return res.data
    }
  })

  const query = useQuery({
    queryKey: ['prefixes', pagination, sorting, data?.code, data?.region],
    queryFn: async () => {
      const res = await client.get('/prefixes', {
        params: {
          page: pagination.pageIndex + 1,
          size: pagination.pageSize,
          ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
          full_code: `${data.region || ''}${data.code || ''}`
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
              href={`/documents/${row.original.document?.number}`}
            >{`${row.original.document?.number}#`}</Typography>
            <Typography variant='body2'>{!!row.original.document && digitsEnToFa(row.original.document.created_at)}</Typography>
          </div>
        )
      }),
      columnHelper.accessor('operator', {
        header: 'بهره بردار',
        cell: ({ row }) => <Typography>{row.original.operator}</Typography>
      }),
      columnHelper.accessor('range', {
        header: 'طول ارقام',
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
      sorting,
      columnVisibility: {
        document__number: !!data?.document?.number
      }
    },
    initialState: {
      pagination: {
        pageSize: 20
      },
      sorting: [
        {
          id: 'document__number',
          desc: true
        }
      ],
      // columnVisibility: {
      //   document__number: false
      // }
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
      <CardContent className='sm:!p-12'>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <div className='p-6 bg-actionHover rounded'>
              <div className='flex justify-between gap-y-4 flex-col sm:flex-row'>
                <div className='flex flex-col gap-4'>
                  <div className='flex items-center gap-2.5'>
                    <Logo />
                  </div>
                  <div>
                    <Typography color='text.primary'>نوع مرکز {data?.center_type}</Typography>
                  </div>
                  <div className='flex items-center gap-2.5'>
                    <CustomAvatar skin='light' color='info' className='is-8 bs-8'>
                      <i className='tabler-quote' />
                    </CustomAvatar>
                    <div className='flex flex-col flex-wrap'>
                      <Typography variant='body2' className='font-medium'>
                        توضیحات
                      </Typography>
                      {data?.description && <Typography variant='body2'>{data?.description}</Typography>}
                    </div>
                  </div>
                </div>
                <div className='flex flex-col gap-6'>
                  <Typography variant='h5'>{`پیش شماره ${data?.region || ''}${data?.code}`}</Typography>
                  <div className='flex flex-col gap-1'>
                    <Typography color='text.primary'>{`کد: ${data?.region || '-'}`}</Typography>
                    <Typography color='text.primary'>{`پیش شماره: ${data?.code}`}</Typography>
                  </div>
                </div>
              </div>
            </div>
          </Grid>
          <Grid item xs={12}>
            <PagedListTable query={query} table={table} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default PreviewCard
