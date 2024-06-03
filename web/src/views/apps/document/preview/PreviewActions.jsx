'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import { useQuery } from '@tanstack/react-query'

const PreviewActions = ({ number }) => {
  // Hooks
  const { data } = useQuery({
    queryKey: ['documents', number],
    queryFn: async () => {
      const res = await client.get(`/documents/${number}`)

      return res.data
    }
  })

  return (
    <>
      <Card>
        <CardContent className='flex flex-col gap-4'>
          <Button
            fullWidth
            variant='contained'
            className='capitalize'
            startIcon={<i className='tabler-send' />}
            onClick={() => {}}
          >
            بارگیری فایل سند
          </Button>
          {data?.data_file && (<Button component={Link} href={data?.data_file} fullWidth color='secondary' variant='tonal' className='capitalize'>
            فایل اکسل
          </Button>)}
          <div className='flex items-center gap-4'>
            <Button
              fullWidth
              target='_blank'
              component={Link}
              color='secondary'
              variant='tonal'
              className='capitalize'
              href={`/apps/invoice/print/${number}`}
            >
              فایل افزودن
            </Button>
            <Button
              fullWidth
              component={Link}
              color='secondary'
              variant='tonal'
              className='capitalize'
              href={`apps/invoice/edit/${number}`}
            >
              فایل حذف
            </Button>
          </div>
          <Button
            fullWidth
            color='success'
            variant='contained'
            className='capitalize'
            onClick={() => {}}
            startIcon={<i className='tabler-checks' />}
          >
            تایید سند
          </Button>

          {data?.can_delete && <Button
            fullWidth
            color='error'
            variant='contained'
            className='capitalize'
            onClick={() => {}}
            startIcon={<i className='tabler-trash' />}
          >
            حذف سند
          </Button>}
        </CardContent>
      </Card>
    </>
  )
}

export default PreviewActions
