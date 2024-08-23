'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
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
import { FormControlLabel, IconButton, List, ListItem } from '@mui/material'

// Component Imports
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import DialogCloseButton from '@/components/DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

import client from '@/libs/api'
import FileUploaderSingle from '@/components/FileUploaderSingle'

const ConfirmDocumentDialog = ({ open, setOpen, id }) => {
  const [files, setFiles] = useState([])

  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async file => {
      const data = new FormData()

      data.append('status', 'confirmed')

      if (file) {
        data.append('signed_file', file)
      }

      const res = await client.put(`/documents/${id}/confirm`, data)

      return res.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ predicate: () => true })
      toast.success('تایید سند با موفقیت انجام شد')
      setOpen(false)
    },
    onError: e => {
      toast.error('خطا در تایید سند')
      console.error(e)
    }
  })

  const onSelectFiles = files => {
    setFiles(files)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleRemoveFile = file => {
    const uploadedFiles = files
    const filtered = uploadedFiles.filter(i => i.name !== file.name)

    setFiles([...filtered])
  }

  const renderFilePreview = file => {
    if (file.type.startsWith('image')) {
      return <img width={38} height={38} alt={file.name} src={URL.createObjectURL(file)} />
    } else {
      return <i className='tabler-file-description' />
    }
  }

  const fileList = files.map(file => (
    <ListItem key={file.name} className='flex justify-between'>
      <div className='file-details flex items-center'>
        <div className='file-preview p-3'>{renderFilePreview(file)}</div>
        <div>
          <Typography className='file-name'>{file.name}</Typography>
          <Typography className='file-size' variant='body2'>
            {Math.round(file.size / 100) / 10 > 1000
              ? `${(Math.round(file.size / 100) / 10000).toFixed(1)} mb`
              : `${(Math.round(file.size / 100) / 10).toFixed(1)} kb`}
          </Typography>
        </div>
      </div>
      <IconButton onClick={() => handleRemoveFile(file)}>
        <i className='tabler-x text-xl' />
      </IconButton>
    </ListItem>
  ))

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth='md'
      scroll='body'
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={handleClose} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-16 sm:pbe-6 sm:pli-16'>
        تایید سند
        <Typography component='span' className='flex flex-col text-center'>
          فایل تایید شده را اینجا بارگزاری کنید
        </Typography>
      </DialogTitle>
      <form onSubmit={e => e.preventDefault()}>
        <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <FileUploaderSingle
                accept={{
                  'application/pdf': ['.pdf']
                }}
                title='فایل تایید را اینجا رها کنید'
                multiple={false}
                onSelect={onSelectFiles}
              />
              {!!files.length && <List className='flex'>{fileList}</List>}
            </Grid>
          </Grid>
        </DialogContent>
        {mutation.isPending && <LinearProgress />}
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button
            variant='contained'
            onClick={() => {
              mutation.mutate(files[0])
            }}
            type='submit'
          >
            تایید
          </Button>
          <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
            انصراف
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default ConfirmDocumentDialog
