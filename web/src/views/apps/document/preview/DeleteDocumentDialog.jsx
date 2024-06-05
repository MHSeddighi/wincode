'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Chip from '@mui/material/Chip'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'

import Switch from '@mui/material/Switch'
import { DialogContentText, FormControlLabel, IconButton, List, ListItem } from '@mui/material'

// Component Imports
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import DialogCloseButton from '@/components/DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

import client from '@/libs/api'
import FileUploaderSingle from '@/components/FileUploaderSingle'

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
