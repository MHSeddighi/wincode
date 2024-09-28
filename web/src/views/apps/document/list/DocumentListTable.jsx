'use client'

import { useEffect, useMemo, useState } from 'react'

import Link from 'next/link'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Tooltip from '@mui/material/Tooltip'

import classnames from 'classnames'
import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { toast } from 'react-toastify'

import StepEdit from '../wizard/StepEdit'
import CreateDocument from '../wizard'

import PagedListTable from '@/components/PagedListTable'

import CustomAvatar from '@core/components/mui/Avatar'
import CustomTextField from '@core/components/mui/TextField'

import { getInitials } from '@/utils/getInitials'

import client from '@/libs/api'
import { getFullName } from '@/utils/name'
import { useProfile } from '@/hooks/auth'

import { transformObject } from '@/utils/request'
import StepDelete from '@views/apps/document/wizard/StepDelete'

// Vars
const documentStatusObj = {
  pending: { color: 'secondary', icon: 'tabler-send', text: 'در انتظار تایید' },
  confirmed: { color: 'success', icon: 'tabler-check', text: 'تایید شده' },
  executed: { color: 'success', icon: 'tabler-checks', text: 'اجرا شده' },
  rejected: { color: 'error', icon: 'tabler-x', text: 'رد شده' },
}

// Column Definitions
const columnHelper = createColumnHelper()

const DocumentListTable = () => {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [documentId, setDocumentId] = useState('')
  const [filters, setFilters] = useState({})
  const queryClient = useQueryClient()
  const { can } = useProfile()

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const query = useQuery({
    // enabled: false,

    queryKey: ['documents', pagination, filters],
    queryFn: async () => {
      const res = await client.get('/documents', {
        params: {
          page: pagination.pageIndex + 1,
          size: pagination.pageSize,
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

  const onChangeFilters = e => {
    setPagination({
      pageIndex: 0,
      pageSize: 10
    })
    setFilters({ ...filters, number__startswith: e.target.value })
  }

  const handleInitDocument = async () => {
    try {
      const res = await client.post('/documents/init')

      setDocumentId(res.data.uuid)
      setDialogOpen(true)
    } catch (e) {
      if (Array.isArray(e.response.data)) {
        toast.error(e.response.data.join('\n'));
      } else {
        toast.error('مشکلی پیش امده است.')
      }
    }
  }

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
      columnHelper.accessor('id', {
        header: '#',
        cell: ({ row }) => (
          <Typography
            component={Link}
            href={`/documents/${row.original.number}`}
            color='primary'
          >{`${row.original.number}#`}</Typography>
        )
      }),
      columnHelper.accessor('status', {
        header: 'وضعیت',
        cell: ({ row }) => (
          <Tooltip
            title={
              <div>
                <Typography variant='body2' component='span' className='text-inherit'>
                  {documentStatusObj[row.original.state].text}
                </Typography>
                {row.original.state === 'confirmed' && row.original.signed_at && (
                  <>
                    <br />
                    <Typography variant='body2' component='span' className='text-inherit'>
                      تاریخ امضا:
                    </Typography>{' '}
                    {digitsEnToFa(row.original.signed_at)}
                  </>
                )}
                {row.original.state === 'executed' && row.original.exec_at && (
                  <>
                    <br />
                    <Typography variant='body2' component='span' className='text-inherit'>
                      تاریخ اجرا:
                    </Typography>{' '}
                    {digitsEnToFa(row.original.exec_at)}
                  </>
                )}
              </div>
            }
          >
            <CustomAvatar skin='light' color={documentStatusObj[row.original.state].color} size={28}>
              <i className={classnames('bs-4 is-4', documentStatusObj[row.original.state].icon)} />
            </CustomAvatar>
          </Tooltip>
        )
      }),
      columnHelper.accessor('creator', {
        header: 'کاربر ثبت',
        cell: ({ row }) => (
          <div className='flex items-center gap-3'>
            {getAvatar({ avatar: row.original.creator.avatar, name: getFullName(row.original.creator) })}
            <div className='flex flex-col'>
              <Typography className='font-medium' color='text.primary'>
                {getFullName(row.original.creator)}
              </Typography>
              <Typography variant='body2'>
                {row.original.creator.phone && digitsEnToFa(row.original.creator.phone)}
              </Typography>
            </div>
          </div>
        )
      }),
      columnHelper.accessor('createdAt', {
        header: 'زمان ایجاد',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.created_at)}</Typography>
      }),
      columnHelper.accessor('action', {
        header: 'عملیات',
        cell: ({ row }) => (
          <div className='flex items-center'>
            <IconButton>
              <Link href={`/documents/${row.original.number}`} className='flex'>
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

  const createDocumentMutation = useMutation({
    mutationFn: async data => {
      await client.put(`/documents/${documentId}/update`, {
        status: 'pending',
        ...data
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries('documents')
    }
  })

  const handleCreateDocument = state => {
    toast.promise(
      async () => {
        await createDocumentMutation.mutateAsync({
          prefixes: state.raw,
          deleted_prefixes: state.deleted
        })
        setDialogOpen(false)
      },
      {
        pending: 'در حال ایجاد سند',
        success: 'سند با موفقیت ایجاد شد',
        error: {
          render({ data }) {
            return JSON.stringify(data.response.data)
          }
        }
      }
    )
  }

  const table = useReactTable({
    data: query.data?.results ?? [],
    rowCount: query.data?.count,
    columns,
    state: {
      rowSelection,
      pagination
    },
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    manualPagination: true,
    enableSorting: false,
    enableRowSelection: true,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  })

  const getAvatar = params => {
    const { avatar, name } = params

    if (avatar) {
      return <CustomAvatar src={avatar} skin='light' size={34} />
    } else {
      return (
        <CustomAvatar skin='light' size={34}>
          {getInitials(name)}
        </CustomAvatar>
      )
    }
  }

  return (
    <Card>
      <CardContent className='flex justify-between flex-col items-start md:items-center md:flex-row gap-4'>
        <div className='flex items-cenhttps://demos.pixinvent.com/vuexy-nextjs-admin-template/documentation/docs/user-interface/components/toasts/ter justify-between gap-4'>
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
          <CustomTextField
            value={filters.number__startswith || ''}
            onChange={onChangeFilters}
            placeholder='فیلتر بر اساس شماره'
            className='is-[250px]'
          />
        </div>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          {can('add', 'document') && (
            <Button
              variant='contained'
              startIcon={<i className='tabler-plus' />}
              onClick={async () => {
                await handleInitDocument()
              }}
              className='is-full sm:is-auto'
            >
              ایجاد فایل نامبرینگ
            </Button>
          )}
        </div>
      </CardContent>
      <PagedListTable table={table} query={query} />
      <CreateDocument
        initial={{ documentId }}
        open={dialogOpen}
        setOpen={setDialogOpen}
        steps={[
          {
            title: 'ورود اطلاعات',
            icon: 'tabler-transfer-in',
            render: ({ state, setState }) => <StepEdit state={state} setState={setState} />
          },
          {
            title: 'حذف اطلاعات',
            icon: 'tabler-trash',
            render: ({ state, setState }) => (
              <StepDelete
                state={state}
                setState={setState}
                hint='برای حذف پیش شماره های موجود در سامانه آن ها را انتخاب کنید.'
              />
            )
          }
        ]}
        onSubmit={handleCreateDocument}
      />
    </Card>
  )
}

export default DocumentListTable
