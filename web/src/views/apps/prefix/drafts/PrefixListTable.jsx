'use client'

import { useEffect, useMemo, useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Chip from '@mui/material/Chip'

import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { toast } from 'react-toastify'

import Dialog from '@mui/material/Dialog'

import DialogTitle from '@mui/material/DialogTitle'

import DialogContent from '@mui/material/DialogContent'

import DialogContentText from '@mui/material/DialogContentText'

import DialogActions from '@mui/material/DialogActions'

import PagedListTable from '@/components/PagedListTable'
import LazyLink from '@/components/LazyLink'
import CustomTextField from '@core/components/mui/TextField'

import { createParams, paramsToString, transformObject } from '@/utils/request'

import client from '@/libs/api'
import EditPrefixDialog from '@views/apps/prefix/edit/EditPrefixDialog'
import { useProfile } from '@/hooks/auth'
import Link from 'next/link'

const columnHelper = createColumnHelper()

const PrefixListTable = ({ filters, pagination, setPagination, sorting, setSorting }) => {
  const [open, setOpen] = useState(false)
  const [descOpen, setDescOpen] = useState(false)
  const [warnOpen, setWarnOpen] = useState(false)
  const [description, setDescription] = useState('')
  const [currentRowId, setCurrentRowId] = useState(null)
  const [currentRow, setCurrentRow] = useState({})
  const { can } = useProfile()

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
              size='medium'
              variant='outlined'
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
            {can('delete', 'document') && (<IconButton
              onClick={() => {
                setCurrentRowId(row.original.id)
                setWarnOpen(true)
              }}
            >
              <i className='tabler-trash text-[22px]' style={{ color: 'var(--mui-palette-tertiary-main)' }} />
            </IconButton>)}
            {can('change', 'document') && (<IconButton
              onClick={() => {
                setCurrentRow(row.original)
                setOpen(true)
              }}
            >
              <i className='tabler-edit text-[22px] text-textSecondary' />
            </IconButton>)}
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [open, setOpen, setCurrentRowId, currentRow, setCurrentRow]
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

  const fetchPrefix = async params => {
    const res = await client.get('/prefixes', {
      params: {
        page: 1,
        size: 1,
        ...params
      }
    })

    const results = res.data?.results ?? []

    return results.length > 0 ? results[0] : null
  }

  const queryClient = useQueryClient()

  const createPrefixMutation = useMutation({
    mutationFn: async data => {
      const newData = { ...data }

      if (!newData.range_min) newData.range_min = 0
      if (!newData.range_max) newData.range_max = 0

      if (newData?.id) {
        await client.put(`/prefixes/${newData.id}/update`, data)
      } else {
        await client.post(`/prefixes/create`, newData)
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries('prefixes')
      toast.success('پیش شماره با موفقیت ذخیره شد')
    },
    onError: e => {
      if (Array.isArray(e.response.data.new_password)) {
        toast.error(e.response.data.new_password.join('\n'))
      } else {
        toast.error('مشکلی پیش امده است.')
      }

      console.error(e)
    }
  })

  const deletePrefixMutation = useMutation({
    mutationFn: async rowId => {
      await client.delete(`/prefixes/${rowId}/delete`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries('prefixes')
      toast.success('پیش شماره با موفقیت حذف شد')
    },
    onError: e => {
      if (Array.isArray(e.response.data.new_password)) {
        toast.error(e.response.data.new_password.join('\n'))
      } else {
        toast.error('مشکلی پیش امده است.')
      }

      console.error(e)
    }
  })

  return (
    <Card
      sx={{
        boxShadow: 'none',
        background: 'none',
        background: 'radial-gradient(circle, var(--mui-palette-background-paper) 80%, transparent 100%)'
      }}
    >
      <CardContent className='flex justify-between flex-col items-start md:items-center md:flex-row gap-4 p-0 mb-5'>
        <Typography className='text-xl' sx={{ fontWeight: '600' }}>
          لیست پیش شماره های فاقد سند
        </Typography>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          {can('add', 'document') && (
            <Button
              color='primary'
              variant='outlined'
              onClick={() => {
                setCurrentRow({})
                setOpen(true)
              }}
              startIcon={<i className='tabler-plus' />}
              className='is-full sm:is-auto rounded-4xl'
            >
              افزودن پیش شماره
            </Button>
          )}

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
      <EditPrefixDialog
        open={open}
        initial={currentRow}
        setOpen={setOpen}
        onSubmit={createPrefixMutation.mutate}
        filterFn={(fieldName, queryResult) => !!queryResult}
        queryFn={fetchPrefix}
        override={false}
      />
      <PagedListTable table={table} query={query} />

      <Dialog
        open={descOpen}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setDescOpen(false)
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>توضیحات</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>{description}</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button
            onClick={() => {
              setDescOpen(false)
              setDescription('')
            }}
          >
            تایید
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={warnOpen}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setWarnOpen(false)
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>حذف پیش شماره؟</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>
            آیا از حذف پیش شماره اطمینان دارید؟
            <br />
            <strong>این عمل قابل بازگشت نیست.</strong>
          </DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button onClick={() => setWarnOpen(false)}>انصراف</Button>
          <Button
            onClick={() => {
              deletePrefixMutation.mutate(currentRowId)
              setWarnOpen(false)
            }}
          >
            تایید
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PrefixListTable
