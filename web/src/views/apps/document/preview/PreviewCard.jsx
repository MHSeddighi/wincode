'use client'

// MUI Imports
import { useState, useEffect, useMemo } from 'react'

import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Divider from '@mui/material/Divider'

// Next Imports

// MUI Imports
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'

import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { useQuery, keepPreviousData } from '@tanstack/react-query'

// Third-party Imports

import { digitsEnToFa } from '@persian-tools/persian-tools'

// Component Imports
import { toast } from 'react-toastify'

import { Avatar } from '@mui/material'

import PagedListTable from '@/components/PagedListTable'

// Util Imports

// Style Imports
import client from '@/libs/api'

// Component Imports
import Logo from '@components/layout/shared/Logo'

// Style Imports
import { getFullName } from '@/utils/name'
import { getInitials } from '@/utils/getInitials'
import CustomAvatar from '@/@core/components/mui/Avatar'
import { transformObject } from '@/utils/request'

const documentStatusObj = {
  pending: { color: 'secondary', icon: 'tabler-send', text: 'در انتظار تایید' },
  confirmed: { color: 'success', icon: 'tabler-check', text: 'تایید شده' },
  executed: { color: 'success', icon: 'tabler-check', text: 'اجرا شده' },
  not_executed: { color: 'error', icon: 'tabler-x', text: 'اجرا نشده' },
  rejected: { color: 'error', icon: 'tabler-x', text: 'رد شده' }
}

const columnHelper = createColumnHelper()

const PreviewCard = ({ number }) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 20
  })

  const [sorting, setSorting] = useState([])

  const { data } = useQuery({
    queryKey: ['documents', number],
    queryFn: async () => {
      const res = await client.get(`/documents/${number}`)

      return res.data
    }
  })

  const query = useQuery({
    queryKey: ['prefixes', pagination, sorting, number],
    queryFn: async () => {
      const res = await client.get('/prefixes', {
        params: {
          page: pagination.pageIndex + 1,
          size: pagination.pageSize,
          ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
          ...transformObject({
            document__number: number,
            matched_status: ['new_prefix', 'operator_change', 'length_fix', 'edit_prefix']
          })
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
        pageSize: 20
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
                    <Typography color='text.primary'>ثبت شده در {digitsEnToFa(data?.created_at ?? '')}</Typography>
                  </div>
                  <div className='flex justify-start gap-5'>
                    <div className='flex items-center gap-2.5'>
                      {data?.status && (
                        <CustomAvatar skin='light' color={documentStatusObj[data.status].color} className='is-8 bs-8'>
                          <i className={documentStatusObj[data.status].icon} />
                        </CustomAvatar>
                      )}
                      <div className='flex flex-col flex-wrap'>
                        <Typography variant='body2' className='font-medium'>
                          {data?.status && documentStatusObj[data.status].text}
                        </Typography>
                        {data?.status === 'confirmed' && (
                          <Typography variant='body2'>{digitsEnToFa(data.signed_at)}</Typography>
                        )}
                      </div>
                    </div>
                    <div className='flex items-center gap-2.5'>
                      {data?.execution && (
                        <>
                          <CustomAvatar skin='light' color={documentStatusObj[data?.execution]?.color} className='is-8 bs-8'>
                            <i className={documentStatusObj[data?.execution]?.icon} />
                          </CustomAvatar>
                          <div className='flex flex-col flex-wrap'>
                            <Typography variant='body2' className='font-medium'>
                              {documentStatusObj[data?.execution].text}
                            </Typography>
                            {data?.execution === 'executed' && data?.exec_at && (
                              <Typography variant='body2'>{digitsEnToFa(data.exec_at)}</Typography>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className='flex items-center gap-2.5'>
                    <Avatar
                      alt={!!data?.creator ? getFullName(data.creator) : 'User'}
                      src={data?.creator.avatar}
                      className='is-8 bs-8'
                    >
                      {!!data?.creator && getFullName(data.creator) && getInitials(getFullName(data.creator))}
                    </Avatar>
                    <div className='flex flex-col flex-wrap'>
                      <Typography variant='body2' className='font-medium'>
                        {data?.creator && getFullName(data.creator)}
                      </Typography>
                    </div>
                  </div>
                </div>
                <div className='flex flex-col gap-6'>
                  <Typography variant='h5'>{`سند شماره #${data?.number}`}</Typography>
                  <div className='flex flex-col gap-1'>
                    {/* <Typography color='text.primary'>{`Date Issued: ${invoiceData.issuedDate}`}</Typography> */}
                    {/* <Typography color='text.primary'>{`Date Due: ${invoiceData.dueDate}`}</Typography> */}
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
