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
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import ConfirmDocumentDialog from './ConfirmDocumentDialog'
import DeleteDocumentDialog from './DeleteDocumentDialog'
import { useProfile } from '@/hooks/auth'
import client from '@/libs/api'
import { toast } from 'react-toastify'


const PreviewActions = ({ number }) => {
  const [confirmation, setConfirmation] = useState(false)
  const [deletion, setDeletion] = useState(false)
  const [executed, setExecution] = useState(false)
  const { can } = useProfile()
  const queryClient = useQueryClient()

  // Hooks
  const { data, refetch } = useQuery({
    queryKey: ['documents', number, executed],
    queryFn: async () => {
      const res = await client.get(`/documents/${number}`)

      return res.data
    }
  })


  const mutation = useMutation({
    mutationFn: async () => {
      const res = await client.patch(`/documents/${data?.uuid}/exec`, {
        "execution": "executed"
      });

      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ predicate: () => true })
      toast.success('اجرای سند با موفقیت انجام شد')
    },
    onError: e => {
      toast.error('خطا در اجرای سند')
      console.error(e)
    }
  })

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
              مشاهده فایل PDF
            </Button>
          )}

          {can('change', 'document') && data?.execution != "executed" && data?.status == 'confirmed' && (
            <Button
              fullWidth
              color='success'
              variant='contained'
              className='capitalize'
              onClick={() => {
                mutation.mutate()
              }}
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
