import { useCallback, useEffect, useMemo, useState } from 'react'

import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { createColumnHelper, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import { digitsEnToFa } from '@persian-tools/persian-tools'

import ListTable from '@components/ListTable'

const columnHelper = createColumnHelper()

const StepInit = ({ state, setState, hint }) => {
  const [data, setData] = useState(state?.original?.map(r => ({ ...r, id: `${r.region}${r.code}` })) ?? [])

  useEffect(() => {
    const raw = (state?.original ?? []).map(p => {
      const d = { ...p }

      d.range_min = Math.max(p?.range_min - 4, 0)
      d.range_max = Math.max(p?.range_max - 4, 0)

      return d
    })

    setState({ ...state, original: data, init: raw })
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
        })
      ]

      return tmpData
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data]
  )

  const sortData = () => {
    return data.sort((a, b) => {
      if (a.region == b.region) {
        return a.code - b.code
      } else {
        return a.region - b.region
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

  return (
    <Grid>
      {hint && <Typography variant='body'>{hint}</Typography>}
      <div className='flex items-center justify-end gap-4 pb-4'>
        <Button variant='outlined' className='is-full sm:is-auto' onClick={handleFullScreenMode}>
          حالت تمام صفحه
        </Button>
      </div>

      <ListTable table={table} />
    </Grid>
  )
}

export default StepInit
