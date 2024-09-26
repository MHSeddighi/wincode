// React Imports
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

// Next Imports

// MUI Imports
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import IconButton from '@mui/material/IconButton'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import { useTheme } from '@mui/material'

import EditPrefixDialog from '../../prefix/edit/EditPrefixDialog'

import tableStyles from '@core/styles/table.module.css'

const columnHelper = createColumnHelper()

const StepEdit = ({ state, setState, showActions = true, hint }) => {
  const [currentRow, setCurrentRow] = useState(null)
  const [open, setOpen] = useState(false)
  const theme = useTheme()
  const [data, setData] = useState(state?.raw?.map(r => ({ ...r, id: `${r.region || ''}${r.code || ''}` })) ?? [])
  const [isFullScreen, setFullScreen] = useState(false)


  const handleEditRow = row => {
    setCurrentRow(row)
    setOpen(true)
  }

  useEffect(() => {
    const newData = data.filter(d => d.code && d.operator)

    const allData = [...(state?.init ?? []), ...newData];

    setState({ ...state, raw: newData, all: allData })
  }, [data, setState])

  const columns = useMemo(
    () => {
      var tmpData = [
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
        columnHelper.accessor('center_type', {
          header: 'نوع مرکز',
          cell: ({ row }) => <Typography>{row.original.center_type}</Typography>
        }),
      ]

      if (showActions) {
        tmpData = [...tmpData, columnHelper.accessor('action', {
          header: 'عملیات',
          cell: ({ row }) => (
            <div className='flex items-center'>
              <IconButton onClick={() => handleEditRow(row)}>
                <i className='tabler-edit text-[22px] text-textSecondary' />
              </IconButton>
              <IconButton onClick={() => handleDeleteRow(row)}>
                <i className='tabler-trash text-[22px] text-error' />
              </IconButton>
            </div>
          ),
          enableSorting: false
        })]
      }


      return tmpData;

    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, showActions]
  )

  const handleAddRow = () => {
    // console.log('add', data);
    setData([...data, { id: data.length + 1, range_min: 0, range_max: 0 }])
  }

  const handleDeleteRow = row => {
    const newData = data.filter(r => r.id !== row.original.id)

    setData(newData)
  }

  const handleUpdateRow = original => {
    const index = data.findIndex(r => r.id === currentRow.original.id)

    if (index !== -1) {
      const newData = [...data]

      newData[index] = original
      setData(newData)
    }
  }

  const sortData = () => {
    return data.sort((a, b) => {
      if (a.region == b.region) {
        return a.code - b.code;
      } else {
        return a.region - b.region;
      }
    })
  }

  const table = useReactTable({
    data: sortData(),
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  const handleFullScreenMode = () => {
    setFullScreen(f => !f)
  }

  const style = useMemo(() => {
    if (isFullScreen) {
      return { header: { position: 'sticky', top: 0, zIndex: 10 }, table: { zIndex: 10, position: 'fixed', top: 0, bottom: 0, right: 0, left: 0, backgroundColor: theme.palette.background.default } }
    } else {
      return {
        table: { overflowY: 'auto', maxHeight: '600px' }, header: {
          position: 'sticky', top: 0, zIndex: 10
        }
      }

    }
  }, [isFullScreen])

  const escFunction = useCallback((event) => {
    if (event.key === "Escape") {
      setFullScreen(false)
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", escFunction, false);

    return () => {
      document.removeEventListener("keydown", escFunction, false);
    };
  }, [escFunction]);

  return (
    <Grid >
      {hint && <Typography variant='body'>
        {hint}
      </Typography>}
      <div className='flex items-center justify-end gap-4 pb-4'>
        <Button
          variant='outlined'
          className='is-full sm:is-auto'
          onClick={handleFullScreenMode}
        >
          حالت تمام صفحه
        </Button>
        {showActions && <Button
          variant='contained'
          startIcon={<i className='tabler-plus' />}
          className='is-full sm:is-auto'
          onClick={handleAddRow}>
          افزودن سطر
        </Button>}

      </div>
      {isFullScreen && <Button className="fixed top-2 left-4 z-30 " variant='contained' onClick={() => setFullScreen(false)}>
        خروج از حالت تمام صفحه
      </Button>}
      <div className='overflow-x-auto' style={style.table}>
        <table className={tableStyles.table} >
          <thead className="transition-all backdrop-blur-xl" style={style.header}>
            {table?.getHeaderGroups()?.map(headerGroup => (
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
          {table.getRowModel().rows.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  سطری وجود ندارد
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table.getRowModel().rows.map(row => {
                return (
                  <tr key={row.id}>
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
      {currentRow?.original && (
        <EditPrefixDialog open={open} setOpen={setOpen} initial={currentRow?.original} onSubmit={handleUpdateRow} />
      )}
    </Grid>
  )
}

export default StepEdit
