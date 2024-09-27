import { useEffect, useMemo, useState } from 'react'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import { getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { v4 as uuidv4 } from 'uuid'

import ListTable from '@components/ListTable'
import { commonHeaders } from '@/libs/table'

const StepInit = ({ state, setState, hint }) => {
  const [data, setData] = useState(state?.original?.map(r => ({ ...r, uuid: uuidv4() })) ?? [])

  useEffect(() => {
    const raw = (state?.original ?? []).map(p => {
      const d = { ...p }

      d.range_min = Math.max(p?.range_min - 4, 0)
      d.range_max = Math.max(p?.range_max - 4, 0)

      return d
    })

    setState({ ...state, original: data, init: raw })
  }, [data, setState])

  const columns = useMemo(() => commonHeaders, [data])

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
      <ListTable table={table} />
    </Grid>
  )
}

export default StepInit
