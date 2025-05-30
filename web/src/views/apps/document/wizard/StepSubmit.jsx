import { useEffect, useMemo } from 'react'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import IconButton from '@mui/material/IconButton'

import { v4 as uuidv4 } from 'uuid'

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

      const result = [...query.data.prefixes, ...deleted].map(prefix => ({ ...prefix, uuid: prefix.uuid || uuidv4() }))

      setState({ ...state, result })
    }
  }, [query.data])

  const commonColumns = useMemo(
    () => [
      columnHelper.accessor('operator', {
        id: 'operator',
        header: 'بهره بردار',
        cell: ({ row }) =>
          row.original.matched_status !== 'operator_change' ? (
            <Typography>{row.original.operator}</Typography>
          ) : (
            <>
              <Typography sx={{ textDecoration: 'line-through' }}>{row.original.matched_parent.operator}</Typography>
              <br />
              <Typography>{row.original.operator}</Typography>
            </>
          )
      }),
      columnHelper.accessor('range', {
        id: 'range',
        header: 'طول ارقام',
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
        id: 'center_name',
        header: 'مرکز',
        cell: ({ row }) => <Typography>{row.original.center_name}</Typography>
      }),
      columnHelper.accessor('region', {
        id: 'region',
        header: 'کد استان',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.region || '-')}</Typography>
      }),
      columnHelper.accessor('code', {
        id: 'code',
        header: 'کد',
        cell: ({ row }) => <Typography>{digitsEnToFa(row.original.code || '-')}</Typography>
      }),
      columnHelper.accessor('scpc', {
        id: 'scpc',
        header: 'SC/PC',
        cell: ({ row }) => <Typography>{row.original.scpc}</Typography>
      }),
      columnHelper.accessor('state', {
        id: 'state',
        header: 'استان',
        cell: ({ row }) => <Typography>{row.original.state}</Typography>
      }),
      columnHelper.accessor('city', {
        id: 'city',
        header: 'شهرستان',
        cell: ({ row }) => <Typography>{row.original.city}</Typography>
      })
    ],
    [state]
  )

  const handleExchange = row => {
    const newResult = state.result

    newResult.find(r => r.uuid === row.uuid).matched_status = 'no_action'
    setState({ ...state, result: newResult })
  }

  const sortData = data => {
    return data.sort((a, b) => {
      if (a.region == b.region) {
        return a.code - b.code
      } else {
        return a.region - b.region
      }
    })
  }

  const tableData = useMemo(() => {
    const filteredData = {
      new_prefix: { rows: [], columns: [] },
      length_fix: { rows: [], columns: [] },
      operator_change: {
        rows: [],
        columns: [
          columnHelper.accessor('action', {
            id: 'operator',
            header: 'عملیات',
            cell: ({ row }) => (
              <div className='flex items-center'>
                <Tooltip title='عدم تغییر بهره بردار'>
                  <IconButton onClick={() => handleExchange(row.original)}>
                    <i className='tabler-replace text-[22px] text-textSecondary' />
                  </IconButton>
                </Tooltip>
              </div>
            ),
            enableSorting: false
          })
        ]
      },
      no_action: { rows: [], columns: [] },
      deleted_temp: { rows: [], columns: [] }
    }
    const sortedResult = sortData(state.result ?? [])
    for (let s of sortedResult) {
      if (s.matched_status) {
        filteredData[s.matched_status].rows.push(s)
      }
    }
    return filteredData
  }, [state])

  return (
    <Grid>
      {hint && <Typography variant='body'>{hint}</Typography>}
      <SubTables tableName='پیش شماره‌های جدید' data={tableData['new_prefix']} commonColumns={commonColumns} />
      <SubTables tableName='اصلاح طول ارقام' data={tableData['length_fix']} commonColumns={commonColumns} />
      <SubTables tableName='تغییر بهره‌بردار' data={tableData['operator_change']} commonColumns={commonColumns} />
      <SubTables tableName='بدون اقدام' data={tableData['no_action']} commonColumns={commonColumns} />
      <SubTables tableName='پیش شماره‌های حذف‌شده' data={tableData['deleted_temp']} commonColumns={commonColumns} />
    </Grid>
  )
}

function SubTables({ tableName, data, commonColumns }) {
  const table = useReactTable({
    data: data.rows ?? [],
    columns: [...commonColumns, ...data?.columns],
    getCoreRowModel: getCoreRowModel()
  })
  const rows = table.getRowModel().rows

  return (
    <>
      {!!rows.length && (
        <>
          <Divider className='my-4'>{tableName}</Divider>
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
                {rows.map(row => {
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
    </>
  )
}

export default StepSubmit
