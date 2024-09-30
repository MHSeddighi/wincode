import { useEffect, useMemo, useState } from 'react'

import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { getCoreRowModel, useReactTable } from '@tanstack/react-table'

import IconButton from '@mui/material/IconButton'

import { v4 as uuidv4 } from 'uuid'

import EditPrefixDialog from '../../prefix/edit/EditPrefixDialog'
import ListTable from '@components/ListTable'
import { columnHelper, commonHeaders } from '@/libs/table'
import client from '@/libs/api'

const StepEdit = ({ state, setState, hint }) => {
  const [currentRow, setCurrentRow] = useState(null)
  const [open, setOpen] = useState(false)
  const [data, setData] = useState(state?.raw?.map(r => ({ ...r, uuid: uuidv4() })) ?? [])

  const handleEditRow = row => {
    setCurrentRow(row)
    setOpen(true)
  }

  useEffect(() => {
    const newData = data.filter(d => d.code && d.operator)

    const allData = [...(state?.init ?? []), ...newData]

    setState({ ...state, raw: newData, all: allData })
  }, [data, setState])

  const columns = useMemo(
    () => {
      return [
        ...commonHeaders,
        columnHelper.accessor('action', {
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
        })
      ]
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data]
  )

  const handleAddRow = () => {
    setData([...data, { uuid: uuidv4(), range_min: 0, range_max: 0 }])
  }

  const handleDeleteRow = row => {
    const newData = data.filter(r => r.uuid !== row.original.uuid)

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

  const fetchPrefix = async params => {

    const res = await client
      .get('/prefixes', {
        params: {
          page: 1,
          size: 1,
          document__number__isnull: false,
          ...params
        }
      })

    const results = res.data?.results ?? []

    return results.length > 0 ? results[0] : null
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
          variant='contained'
          startIcon={<i className='tabler-plus' />}
          className='is-full sm:is-auto'
          onClick={handleAddRow}
        >
          افزودن سطر
        </Button>
      </div>
      <ListTable table={table} />
      {currentRow?.original && (
        <EditPrefixDialog
          open={open}
          setOpen={setOpen}
          initial={currentRow?.original}
          onSubmit={handleUpdateRow}
          filterFn={(fieldName, queryResult) => {
            if (!queryResult) return false

            return ['region', 'code', 'state', 'city', 'scpc', 'center_name', 'center_type', 'description'].includes(
              fieldName
            )
          }}
          queryFn={fetchPrefix}
        />
      )}
    </Grid>
  )
}

export default StepEdit
