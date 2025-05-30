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
import EditInternationalPrefixDialog from '@views/apps/prefix/edit/EditInternationalPrefixDialog'
import { enToFa } from '@/libs/format'

const columnHelper = createColumnHelper()

const InternationalPrefixListTable = ({ filters, pagination, setPagination, sorting, setSorting }) => {
  const [open, setOpen] = useState(false)
  const [descOpen, setDescOpen] = useState(false)
  const [warnOpen, setWarnOpen] = useState(false)
  const [description, setDescription] = useState('')
  const [currentRowId, setCurrentRowId] = useState(null)

  const query = useQuery({
    queryKey: ['international', pagination, sorting, filters],
    queryFn: async () => {
      const res = await client.get('/international/prefixes', {
        params: createParams(pagination, sorting, filters)
      })

      return res.data
    },
    placeholderData: keepPreviousData
  })

  const info = useQuery({
    queryKey: ['international-info'],
    queryFn: async () => {
      const res = await client.get('/international/info')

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
      columnHelper.accessor('zone', {
        header: 'ناحیه',
        cell: ({ row }) => <Typography>{row.original.zone}</Typography>
      }),
      columnHelper.accessor('country', {
        header: 'کشور',
        cell: ({ row }) => <Typography>{row.original.country}</Typography>
      }),
      columnHelper.accessor('region', {
        header: 'کد',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.region || '-')}</Typography>
      }),
      columnHelper.accessor('code', {
        header: 'کد منطقه',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.code || '-')}</Typography>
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
      columnHelper.accessor('type', {
        header: 'نوع',
        cell: ({ row }) => <Typography>{row.original.type}</Typography>
      }),
      columnHelper.accessor('sub_type', {
        header: 'زیر نوع',
        cell: ({ row }) => <Typography>{row.original.sub_type || '-'}</Typography>
      }),
      columnHelper.accessor('location', {
        header: 'مکان',
        cell: ({ row }) => <Typography>{row.original.location || '-'}</Typography>
      }),
      columnHelper.accessor('operator', {
        header: 'بهره بردار',
        cell: ({ row }) => <Typography>{row.original.operator || '-'}</Typography>
      }),
      columnHelper.accessor('update', {
        header: 'بروزرسانی',
        cell: ({ row }) => <Typography>{enToFa(row.original.updated_at)}</Typography>
      }),
      columnHelper.accessor('reference_number', {
        header: 'مرجع',
        cell: ({ row }) => <Typography>{enToFa(row.original.reference_number)}</Typography>
      }),
      columnHelper.accessor('document_number', {
        header: 'سند',
        cell: ({ row }) => <Typography>{enToFa(row.original.document_number)}</Typography>
      })

      // columnHelper.accessor('action', {
      //   header: 'عملیات',
      //   cell: ({ row }) => (
      //     <div className='flex items-center'>
      //       <IconButton onClick={() => {
      //         setCurrentRowId(row.original.id)
      //         setWarnOpen(true)
      //       }}>
      //         <i className='tabler-trash text-[22px] text-error' />
      //       </IconButton>
      //       {row.original.description && (
      //         <IconButton
      //           onClick={() => {
      //             setDescription(row.original.description)
      //             setDescOpen(true)
      //           }}
      //         >
      //           <i className='tabler-article text-[22px] text-textSecondary' />
      //         </IconButton>
      //       )}
      //     </div>
      //   ),
      //   enableSorting: false
      // })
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
        code: !filters.level,
        zone: !filters.level,
        country: !filters.level,
        type: !filters.level,
        sub_type: !filters.level,
        location: !filters.level,
        operator: !filters.level,
        update: !filters.level,
        reference_number: !filters.level,
        document_number: !filters.level
      }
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
    // EDIT THIS LINE: Change route
    const res = await client.get('/prefixes/international', {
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
      // EDIT THIS LINE: Change route
      await client.post(`/prefixes/create`, data)
    },
    onSuccess: () => {
      // EDIT THIS LINE: Change route
      queryClient.invalidateQueries('prefixes')
      toast.success('پیش شماره بین الملل با موفقیت ایجاد شد')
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
      // EDIT THIS LINE: Change route
      await client.delete(`/prefixes/${rowId}/delete`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries('prefixes')
      toast.success('پیش شماره بین الملل با موفقیت حذف شد')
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
        <div>
          <Typography className='text-xl' sx={{ fontWeight: '600' }}>
            لیست بین الملل
          </Typography>
          {!!info.data?.updated_at && (<Typography variant='caption' sx={{ color: 'text.secondary' }}>
            آخرین بروزرسانی: {enToFa(info.data?.updated_at)}
          </Typography>)}
        </div>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          <Button
            variant='contained'
            component={LazyLink}
            target='_blank'
            startIcon={<i className='tabler-printer' />}

            // EDIT THIS LINE: Change route
            href={`/api/international/prefixes/export?${paramsToString({
              ordering: sorting.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
              ...transformObject(filters)
            })}`}
            className='is-full sm:is-auto rounded-4xl'
          >
            دریافت خروجی
          </Button>
        </div>
      </CardContent>
      <EditInternationalPrefixDialog
        open={open}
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

export default InternationalPrefixListTable