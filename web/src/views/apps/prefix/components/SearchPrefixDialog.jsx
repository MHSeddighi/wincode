'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import { DialogContentText } from '@mui/material'

import { toast } from 'react-toastify'

import { LoadingButton } from '@mui/lab'

import DialogCloseButton from '@/components/DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

import client from '@/libs/api'

const SearchPrefixDialog = ({ open, setOpen, initial, onSubmit }) => {
  // States
  const [data, setData] = useState({})
  const [alertOpen, setAlertOpen] = useState(false)
  const [found, setFound] = useState(null)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [checkedCode, setCheckedCode] = useState('.')

  const getFullCode = data => {
    return `${data?.region || ''}${data?.code || ''}`
  }

  const getParams = () => {
    return { full_code: getFullCode(data) }
  }

  const isChecked = () => {
    return checkedCode === getFullCode(data)
  }

  const canSearch = () => {
    return data?.code && !isChecked()
  }

  const handleClose = () => {
    setOpen(false)
  }

  const fetchPrefix = async params => {
    setSubmitLoading(true)

    const res = await client
      .get('/prefixes', {
        params: {
          page: 1,
          size: 1,
          is_active: true,
          history: false,
          ...params
        }
      })
      .finally(() => {
        setSubmitLoading(false)
      })

    const results = res.data?.results ?? []

    return results.length > 0 ? results[0] : null
  }

  const onSearchClicked = async () => {
    const result = await fetchPrefix(getParams())

    setCheckedCode(getFullCode(data))

    if (result) {
      setOpen(false)
      setCheckedCode('.')
      setData({})
      setFound(result)
      onSubmit(result)
      setAlertOpen(true)
    } else {
      setFound(null)
      toast.info('پیش شماره ای با این کد وجود ندارد')
    }
  }

  return (
    <>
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
          جستجوی پیش شماره
        </DialogTitle>
        <form
          onSubmit={e => {
            e.preventDefault()
            e.stopPropagation()
          }}
        >
          <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
            <Grid container spacing={6}>
              <Grid item xs={12} sm={6}>
                <CustomTextField
                  fullWidth
                  label='کد استان'
                  placeholder='کد استان بدون ۰ ابتدا'
                  type='number'
                  value={data?.region}
                  onChange={e => {
                    setData({ ...data, region: e.target.value })
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <CustomTextField
                  fullWidth
                  label='کد'
                  placeholder='پیش شماره'
                  type='number'
                  value={data?.code}
                  onChange={e => {
                    setData({ ...data, code: e.target.value })
                  }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
            <LoadingButton
              loading={submitLoading}
              variant='tonal'
              color='primary'
              type='submit'
              disabled={!canSearch()}
              onClick={() => onSearchClicked()}
            >
              جستجو
            </LoadingButton>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog
        open={alertOpen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setAlertOpen(false)
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>رونویسی پیش شماره؟</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>
            اطلاعات پیش شماره پیدا شد: <strong>{found?.operator}</strong> -{' '}
            <strong>
              {found?.range_max || 0}-{found?.range_min || 0}
            </strong>{' '}
            - <strong>{found?.center_name}</strong> - <strong>{found?.scpc}</strong> - <strong>{found?.state}</strong> -{' '}
            <strong>{found?.city}</strong>
          </DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button onClick={() => setAlertOpen(false)}>متوجه شدم</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default SearchPrefixDialog
