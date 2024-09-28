import { useEffect, useMemo } from 'react'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import IconButton from '@mui/material/IconButton'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { useQuery } from '@tanstack/react-query'

import { Tooltip } from '@mui/material'

import tableStyles from '@core/styles/table.module.css'

import client from '@/libs/api'

const columnHelper = createColumnHelper()

const StepSubmit = ({ state, setState, hint }) => {
  const query = useQuery({
    queryKey: ['compare', state?.all],
    queryFn: async () => {
      const res = await client.post('/documents/compare', { prefixes: state?.all })

      return res.data
    }
  })

  useEffect(() => {
    if (query.data) {
      const deleted = (state?.deleted ?? []).map(prefix => ({ ...prefix, matched_status: 'deleted_temp' }))

      setState({ ...state, result: [...query.data.prefixes, ...deleted] })
    }
  }, [query.data])

  const columns = useMemo(
    () => [
      columnHelper.accessor('operator', {
        header: 'بهره بردار',
        cell: ({ row }) =>
          row.original.matched_status !== 'operator_change' ? (
            <Typography>{row.original.operator}</Typography>
          ) : (
            <>
              <Typography sx={{ textDecoration: 'line-through' }}>{row.original.matched_parent.operator}</Typography>
              <br></br>
              <Typography>{row.original.operator}</Typography>
            </>
          )
      }),
      columnHelper.accessor('range', {
        header: 'ارقام مشترک',
        enableSorting: false,
        cell: ({ row }) => (
          <Typography>
            <Chip
              label={`${row.original.range_max || 0} - ${row.original.range_min || 0}`}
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
            {row.original.matched_status === 'operator_change' && (
              <Tooltip title='عدم تغییر بهره بردار'>
                <IconButton onClick={() => handleExchange(row.original)}>
                  <i className='tabler-replace text-[22px] text-textSecondary' />
                </IconButton>
              </Tooltip>
            )}
          </div>
        ),
        enableSorting: false
      })
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state]
  )

  const handleExchange = row => {
    const newResult = state.result

    newResult.find(r => r.uuid === row.original.uuid).matched_status = 'no_action'
    setState({ ...state, result: newResult })
  }

  const sortedData = (data) => {
    return data.sort((a, b) => {
      if (a.region == b.region) {
        return a.code - b.code;
      } else {
        return a.region - b.region;
      }
    })
  }

  const table = useReactTable({
    data: sortedData(state.result ?? []),
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <Grid>
      {hint && <Typography variant='body'>{hint}</Typography>}
      {!!table.getRowModel().rows.filter(row => row.original?.matched_status === 'new_prefix').length && (
        <>
          <Divider className='my-4'>پیش شماره های جدید</Divider>
          <div className='overflow-x-auto' style={{ overflowY: 'auto', maxHeight: '600px' }}>
            <table className={tableStyles.table}>
              <thead
                className='transition-all backdrop-blur-xl'
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              >
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {header.isPlaceholder ? null : (
                          <>
                            <div className='flex items-center'>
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
              <tbody>
                {table
                  .getRowModel()
                  .rows.filter(row => row.original?.matched_status === 'new_prefix')
                  .map(row => {
                    return (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {!!table.getRowModel().rows.filter(row => row.original?.matched_status === 'length_fix').length && (
        <>
          <Divider className='my-4'>اصلاح طول ارقام مشترکین</Divider>
          <div className='overflow-x-auto' style={{ overflowY: 'auto', maxHeight: '600px' }}>
            <table className={tableStyles.table}>
              <thead
                className='transition-all backdrop-blur-xl'
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              >
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {header.isPlaceholder ? null : (
                          <>
                            <div className='flex items-center'>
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
              <tbody>
                {table
                  .getRowModel()
                  .rows.filter(row => row.original?.matched_status === 'length_fix')
                  .map(row => {
                    return (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {!!table.getRowModel().rows.filter(row => row.original?.matched_status === 'operator_change').length && (
        <>
          <Divider className='my-4'>تغییر بهره بردار</Divider>
          <div className='overflow-x-auto' style={{ overflowY: 'auto', maxHeight: '600px' }}>
            <table className={tableStyles.table}>
              <thead
                className='transition-all backdrop-blur-xl'
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              >
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {header.isPlaceholder ? null : (
                          <>
                            <div className='flex items-center'>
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
              <tbody>
                {table
                  .getRowModel()
                  .rows.filter(row => row.original?.matched_status === 'operator_change')
                  .map(row => {
                    return (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {!!table.getRowModel().rows.filter(row => row.original?.matched_status === 'no_action').length && (
        <>
          <Divider className='my-4'>بدون اقدام</Divider>
          <div className='overflow-x-auto bg-red-100' style={{ overflowY: 'auto', maxHeight: '600px' }}>
            <table className={tableStyles.table}>
              <thead
                className='transition-all backdrop-blur-xl'
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              >
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {header.isPlaceholder ? null : (
                          <>
                            <div className='flex items-center'>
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
              <tbody>
                {table
                  .getRowModel()
                  .rows.filter(row => row.original?.matched_status === 'no_action')
                  .map(row => {
                    return (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {!!table.getRowModel().rows.filter(row => row.original?.matched_status === 'deleted_temp').length && (
        <>
          <Divider className='my-4'>پیش شماره های حذف شده</Divider>
          <div className='overflow-x-auto' style={{ overflowY: 'auto', maxHeight: '600px' }}>
            <table className={tableStyles.table}>
              <thead
                className='transition-all backdrop-blur-xl'
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 10
                }}
              >
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {header.isPlaceholder ? null : (
                          <>
                            <div className='flex items-center'>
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
              <tbody>
                {table
                  .getRowModel()
                  .rows.filter(row => row.original?.matched_status === 'deleted_temp')
                  .map(row => {
                    return (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => (
                          <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                        ))}
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Grid>
  )
}

export default StepSubmit
