'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

import { flexRender } from '@tanstack/react-table'

import { useTheme } from '@mui/material'

import Button from '@mui/material/Button'

import tableStyles from '@core/styles/table.module.css'

const ListTable = ({ table }) => {
  const theme = useTheme()
  const [isFullScreen, setFullScreen] = useState(false)

  const escFunction = useCallback(event => {
    if (event.key === 'Escape') {
      setFullScreen(false)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', escFunction, false)

    return () => {
      document.removeEventListener('keydown', escFunction, false)
    }
  }, [escFunction])

  const style = useMemo(() => {
    if (isFullScreen) {
      return {
        header: { position: 'sticky', top: 0, zIndex: 10 },
        table: {
          zIndex: 10,
          position: 'fixed',
          top: 0,
          bottom: 0,
          right: 0,
          left: 0,
          backgroundColor: theme.palette.background.default
        }
      }
    } else {
      return {
        table: { overflowY: 'auto', maxHeight: '600px' },
        header: {
          position: 'sticky',
          top: 0,
          zIndex: 10
        }
      }
    }
  }, [isFullScreen])

  return (
    <>
      <div className='overflow-x-auto' style={style.table}>
        <table className={tableStyles.table}>
          <thead className='transition-all backdrop-blur-xl' style={style.header}>
            <Button
              onClick={() => setFullScreen(!isFullScreen)}
              variant='outlined'
              className='p-0 min-is-0 flex items-center justify-center absolute left-0'
            >
              {isFullScreen ? (
                <i className='tabler-arrows-diagonal-minimize-2' />
              ) : (
                <i className='tabler-arrows-diagonal' />
              )}
            </Button>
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
    </>
  )
}

export default ListTable
