'use client'

import { useState } from 'react'

import { useRouter } from 'next/navigation'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import LinearProgress from '@mui/material/LinearProgress'
import { DialogContentText } from '@mui/material'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import client from '@/libs/api'

const DeleteDocumentDialog = ({ open, setOpen, id }) => {
  const [files, setFiles] = useState([])
  const router = useRouter()

  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async file => {
      const res = await client.delete(`/documents/${id}/delete`)

      return res.data
    },
    onSuccess: () => {
      toast.success('سند با موفقیت حذف شد')
      setOpen(false)
      router.push('/documents')
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
    onError: e => {
      toast.error('خطا در حذف سند')
      console.error(e)
    }
  })

  return (
    <Dialog
      open={open}
      disableEscapeKeyDown
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      onClose={(event, reason) => {
        if (reason !== 'backdropClick') {
          setOpen(false)
        }
      }}
    >
      <DialogTitle id='alert-dialog-title'>حذف سند؟</DialogTitle>
      <DialogContent>
        <DialogContentText id='alert-dialog-description'>
          با ادامه این عملیات، اطلاعات <strong>سند به همراه تمام پیش شماره های آن</strong> حذف میشوند و اطلاعات اسناد
          قبلی جایگزین میشوند.
        </DialogContentText>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button disabled={mutation.isPending} onClick={() => setOpen(false)}>
          انصراف
        </Button>
        <Button
          disabled={mutation.isPending}
          onClick={() => {
            mutation.mutate(files[0])
          }}
        >
          تایید
        </Button>
      </DialogActions>
      {mutation.isPending && <LinearProgress />}
    </Dialog>
  )
}

export default DeleteDocumentDialog
