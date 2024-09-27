import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import { digitsEnToFa } from '@persian-tools/persian-tools'
import { createColumnHelper } from '@tanstack/react-table'

export const columnHelper = createColumnHelper()

export const commonHeaders = [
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
  })
]
