'use client'

// React Imports
import { useState, useEffect, useMemo } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Tooltip from '@mui/material/Tooltip'
import TablePagination from '@mui/material/TablePagination'

// Third-party Imports
import classnames from 'classnames'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'

import { useQuery, keepPreviousData } from '@tanstack/react-query'

import { digitsEnToFa } from '@persian-tools/persian-tools'

// Component Imports
import { Skeleton } from '@mui/material'

import { toast } from 'react-toastify'

import TablePaginationComponent from '@/components/TablePaginationComponent'

import OptionMenu from '@core/components/option-menu'
import CustomAvatar from '@core/components/mui/Avatar'
import CustomTextField from '@core/components/mui/TextField'

// Util Imports
import { getInitials } from '@/utils/getInitials'

// Style Imports
import tableStyles from '@core/styles/table.module.css'
import client from '@/libs/api'
import { getFullName } from '@/utils/name'

// const fuzzyFilter = (row, columnId, value, addMeta) => {
//   // Rank the item
//   const itemRank = rankItem(row.getValue(columnId), value)

//   // Store the itemRank info
//   addMeta({
//     itemRank
//   })

//   // Return if the item should be filtered in/out
//   return itemRank.passed
// }

// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   // States
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => {
//     setValue(initialValue)
//   }, [initialValue])
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       onChange(value)
//     }, debounce)

//     return () => clearTimeout(timeout)
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [value])

//   return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
// }

// Vars
const documentStatusObj = {
  pending: { color: 'secondary', icon: 'tabler-send', text: 'در انتظار تایید' },
  confirmed: { color: 'success', icon: 'tabler-check', text: 'تایید شده' },
  rejected: { color: 'error', icon: 'tabler-x', text: 'رد شده' }
}

// Column Definitions
const columnHelper = createColumnHelper()

const DocumentListTable = ({ documentData }) => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10
  })

  const query = useQuery({
    queryKey: ['documents', pagination],
    queryFn: async () => {
      const res = await client.get('/documents', {
        params: {
          page: pagination.pageIndex + 1,
          size: pagination.pageSize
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
                  {documentStatusObj[row.original.status].text}
                </Typography>
                {row.original.status === 'confirmed' && (
                  <>
                    <br />
                    <Typography variant='body2' component='span' className='text-inherit'>
                      تاریخ امضا:
                    </Typography>{' '}
                    {row.original.signed_at}
                  </>
                )}
              </div>
            }
          >
            <CustomAvatar skin='light' color={documentStatusObj[row.original.status].color} size={28}>
              <i className={classnames('bs-4 is-4', documentStatusObj[row.original.status].icon)} />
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
              <Typography variant='body2'>{digitsEnToFa(row.original.creator.phone)}</Typography>
            </div>
          </div>
        )
      }),

      // columnHelper.accessor('total', {
      //   header: 'Total',
      //   cell: ({ row }) => <Typography>{`$${row.original.total}`}</Typography>
      // }),
      columnHelper.accessor('createdAt', {
        header: 'زمان ایجاد',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.created_at)}</Typography>
      }),

      // columnHelper.accessor('balance', {
      //   header: 'Balance',
      //   cell: ({ row }) => {
      //     return row.original.balance === 0 ? (
      //       <Chip label='Paid' color='success' size='small' variant='tonal' />
      //     ) : (
      //       <Typography color='text.primary'>{row.original.balance}</Typography>
      //     )
      //   }
      // }),
      columnHelper.accessor('action', {
        header: 'عملیات',
        cell: ({ row }) => (
          <div className='flex items-center'>
            {/* <IconButton>
              <i className='tabler-trash text-[22px] text-textSecondary' />
            </IconButton> */}
            <IconButton>
              <Link href={`/documents/${row.original.number}`} className='flex'>
                <i className='tabler-eye text-[22px] text-textSecondary' />
              </Link>
            </IconButton>
            {/* <OptionMenu
              iconClassName='text-[22px] text-textSecondary'
              options={[
                {
                  text: 'Download',
                  icon: 'tabler-download text-[22px]',
                  menuItemProps: { className: 'flex items-center gap-2 text-textSecondary' }
                },
                {
                  text: 'Edit',
                  icon: 'tabler-pencil text-[22px]',
                  href: `apps/invoice/edit/${row.original.id}`,
                  linkProps: {
                    className: 'flex items-center is-full plb-2 pli-4 gap-2 text-textSecondary'
                  }
                },
                {
                  text: 'Duplicate',
                  icon: 'tabler-copy text-[22px]',
                  menuItemProps: { className: 'flex items-center gap-2 text-textSecondary' }
                }
              ]}
            /> */}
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
      pagination
    },
    initialState: {
      pagination: {
        pageSize: 10
      }
    },
    manualPagination: true,
    enableSorting: false,
    enableRowSelection: true, //enable row selection for all rows
    // enableRowSelection: row => row.original.age > 18, // or enable row selection conditionally per row
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),

    // getSortedRowModel: getSortedRowModel(),
    // getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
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
          <CustomTextField

            // value={globalFilter ?? ''}
            // onChange={value => setGlobalFilter(String(value))}
            placeholder='فیلتر بر اساس شماره'
            className='is-[250px]'
          />
        </div>
        <div className='flex flex-col sm:flex-row is-full sm:is-auto items-start sm:items-center gap-4'>
          <Button
            variant='contained'
            component={Link}
            startIcon={<i className='tabler-plus' />}
            href={'apps/invoice/add'}
            className='is-full sm:is-auto'
          >
            ایجاد فایل نامبرینگ
          </Button>
        </div>
      </CardContent>
      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>
                    {header.isPlaceholder ? null : (
                      <>
                        <div
                          className={classnames({
                            'flex items-center': header.column.getIsSorted(),
                            'cursor-pointer select-none': header.column.getCanSort()
                          })}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {{
                            asc: <i className='tabler-chevron-up text-xl' />,
                            desc: <i className='tabler-chevron-down text-xl' />
                          }[header.column.getIsSorted()] ?? null}
                        </div>
                      </>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          {query.isPending ? (
            <tbody>
              {[...Array(10).keys()].map(i => (
                <tr key={i}>
                  {table.getHeaderGroups()[0].headers.map(header => (
                    <td key={header.id}>
                      <Skeleton variant='text' />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ) : table.getRowModel().rows.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  <Typography>هیچ سندی یافت نشد</Typography>
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table
                .getRowModel()
                .rows.slice(0, table.getState().pagination.pageSize)
                .map(row => {
                  return (
                    <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                      {row.getVisibleCells().map(cell => (
                        <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                      ))}
                    </tr>
                  )
                })}
            </tbody>
          )}
        </table>
      </div>
      <TablePagination
        component={() => <TablePaginationComponent table={table} query={query} />}
        count={table.getRowCount()}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => {
          table.setPageIndex(page)
        }}
        onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
      />
    </Card>
  )
}

export default DocumentListTable
