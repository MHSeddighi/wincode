import { MenuItem, Skeleton } from '@mui/material'
import Pagination from '@mui/material/Pagination'
import Typography from '@mui/material/Typography'

import CustomTextField from '@/@core/components/mui/TextField'

const TablePaginationComponent = ({ table, query }) => {
  return (
    <div className='flex justify-between items-center flex-wrap pli-6 border-bs bs-auto plb-[12.5px] gap-2'>
      {query.isPending ? (
        <Skeleton variant='text'>
          <Typography color='text.disabled'>نمایش 0 تا 0 از 0 سطر</Typography>
        </Skeleton>
      ) : (
        <Typography color='text.disabled'>
          {`نمایش ${table.getRowCount() === 0
            ? 0
            : table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1
            }
        تا ${Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, table.getRowCount())} از ${table.getRowCount()} سطر`}
        </Typography>
      )}

      {query.isPending ? (
        <Skeleton>
          <Pagination
            shape='rounded'
            color='primary'
            variant='tonal'
            count={3}
            page={1}
            showFirstButton
            showLastButton
          />
        </Skeleton>
      ) : (
        <Pagination
          shape='rounded'
          color='primary'
          variant='tonal'
          count={Math.ceil(table.getRowCount() / table.getState().pagination.pageSize)}
          page={table.getState().pagination.pageIndex + 1}
          onChange={(_, page) => {
            table.setPageIndex(page - 1)
          }}
          showFirstButton
          showLastButton
        />
      )}

      {query.isPending ? (
        <Skeleton variant='text'>
          <Typography color='text.disabled'>نمایش 10</Typography>
        </Skeleton>
      ) : (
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
      )}
    </div>
  )
}

export default TablePaginationComponent
