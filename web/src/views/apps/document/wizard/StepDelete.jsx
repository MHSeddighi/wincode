import { useEffect, useMemo, useState } from 'react'

import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { getCoreRowModel, useReactTable } from '@tanstack/react-table'

import IconButton from '@mui/material/IconButton'
import LazyLink from '@/components/LazyLink'

import { createParams, paramsToString, transformObject } from '@/utils/request'


import ListTable from '@components/ListTable'
import { columnHelper, commonHeaders } from '@/libs/table'
import SearchPrefixDialog from '@views/apps/prefix/components/SearchPrefixDialog'

const StepEdit = ({ state, setState, hint }) => {
  const [currentRow, setCurrentRow] = useState(null)
  const [open, setOpen] = useState(false)
  const [data, setData] = useState([])

  useEffect(() => {
    const newData = data.filter(d => d.code)

    setState({ ...state, deleted: newData })
  }, [data, setState])

  const columns = useMemo(
    () => {
      return [
        ...commonHeaders,
        columnHelper.accessor('action', {
          header: 'عملیات',
          cell: ({ row }) => (
            <div className='flex items-center'>
              <IconButton onClick={() => handleDeleteRow(row)}>
                <i className='tabler-x text-[22px] text-error' />
              </IconButton>
            </div>
          ),
          enableSorting: false
        })
      ]
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data]
  )

  const handleAddRow = prefix => {
    setData([...data, prefix])
  }

  const handleDeleteRow = row => {
    const newData = data.filter(r => r.id !== row.original.id)

    setData(newData)
  }

  const handleUpdateRow = original => {
    const index = data.findIndex(r => r.uuid === currentRow.original.uuid)

    if (index !== -1) {
      const newData = [...data]

      newData[index] = original
      setData(newData)
    }
  }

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

  return (
    <Grid>
      {hint && <Typography variant='body'>{hint}</Typography>}
      <div className='flex items-center justify-end gap-4 pb-4'>
        <Button
          variant='outlined'
          component={LazyLink}
          target='_blank'
          href={`/api/prefixes/export?${paramsToString({
            id__in: data.map(d => d.id).join(',')
          })}`}
          color='primary'
          disabled={data.length === 0}
          startIcon={<i className='tabler-printer' />}
          className='is-full sm:is-auto'
        >
          دریافت خروجی
        </Button>
        <Button
          variant='contained'
          startIcon={<i className='tabler-plus' />}
          className='is-full sm:is-auto'
          onClick={() => setOpen(true)}
        >
          افزودن سطر
        </Button>
      </div>
      <ListTable table={table} />
      <SearchPrefixDialog open={open} setOpen={setOpen} onSubmit={handleAddRow} />
    </Grid>
  )
}

export default StepEdit
