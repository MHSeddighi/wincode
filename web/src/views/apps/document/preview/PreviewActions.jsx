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

import axios from 'axios'

import ConfirmDocumentDialog from './ConfirmDocumentDialog'
import DeleteDocumentDialog from './DeleteDocumentDialog'
import { useProfile } from '@/hooks/auth'

const PreviewActions = ({ number }) => {
  const [confirmation, setConfirmation] = useState(false)
  const [deletion, setDeletion] = useState(false)
  const { can } = useProfile()

  // Hooks
  const { data, refetch } = useQuery({
    queryKey: ['documents', number],
    queryFn: async () => {
      const res = await client.get(`/documents/${number}`)

      return res.data
    }
  })

  const execDocument = async () => {
    const res = await axios.patch(`/documents/${data?.uuid}/exec`, {
      "execution": "executed"
    });

    if (res) {
      refetch()
    }
  }

  return (
    <>
      <Card>
        <CardContent className='flex flex-col gap-4'>
          {can('change', 'document') && (data?.source !== 'initial') && (
            <Button
              fullWidth
              variant='contained'
              className='capitalize'
              startIcon={<i className='tabler-send' />}
              component={Link}
              target='_blank'
              href={`/api/documents/${data?.uuid}/export`}
            >
              نمایش فایل سند
            </Button>
          )}
          {data?.data_file && (
            <Button
              component={Link}
              href={data?.data_file}
              fullWidth
              color='secondary'
              variant='tonal'
              className='capitalize'
            >
              فایل اکسل نامبرینگ
            </Button>
          )}
          <div className='flex items-center gap-4'>
            {can('change', 'document') && (data?.source !== 'initial') && (
              <Button
                fullWidth
                target='_blank'
                component={Link}
                color='secondary'
                variant='tonal'
                className='capitalize'
                href={`/api/documents/${data?.uuid}/run`}
              >
                فایل اجرا-افزودن
              </Button>
            )}
            {can('change', 'document') && (data?.source !== 'initial') && (
              <Button
                fullWidth
                component={Link}
                color='secondary'
                variant='tonal'
                target='_blank'
                className='capitalize'
                href={`/api/documents/${data?.uuid}/remove`}
              >
                فایل اجرا-حذف
              </Button>
            )}
          </div>
          {can('change', 'document') && data?.status == 'pending' && (
            <Button
              fullWidth
              color='success'
              variant='contained'
              className='capitalize'
              onClick={() => setConfirmation(true)}
              startIcon={<i className='tabler-checks' />}
            >
              تایید سند
            </Button>
          )}

          {data?.signed_file && (
            <Button
              component={Link}
              href={data?.signed_file}
              fullWidth
              color='secondary'
              variant='tonal'
              className='capitalize'
            >
              فایل تایید
            </Button>
          )}

          {can('change', 'document') && !data?.executed && (
            <Button
              fullWidth
              color='secondary'
              variant='tonal'
              className='capitalize'
              onClick={execDocument}
              startIcon={<i className='tabler-play' />}
            >
              اجرای سند
            </Button>
          )}

          {can('delete', 'document') && data?.can_delete && (
            <Button
              fullWidth
              color='error'
              variant='contained'
              className='capitalize'
              onClick={() => {
                setDeletion(true)
              }}
              startIcon={<i className='tabler-trash' />}
            >
              حذف سند
            </Button>
          )}
        </CardContent>
        <ConfirmDocumentDialog open={confirmation} setOpen={setConfirmation} id={data?.uuid} />
        <DeleteDocumentDialog open={deletion} setOpen={setDeletion} id={data?.uuid} />
      </Card>
    </>
  )
}

export default PreviewActions
