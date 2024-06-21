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
import { DialogContentText, FormControlLabel } from '@mui/material'

// Component Imports
import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import DialogCloseButton from '@/components/DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

import client from '@/libs/api'

import cities from '@/utils/cities.json'

const getCities = state => (cities.filter(city => city.state === state)[0] || { cities: [] }).cities

function isEmpty(obj) {
  for (var prop in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, prop)) {
      return false
    }
  }

  return true
}

const EditPrefixDialog = ({ open, setOpen, initial, onSubmit }) => {
  // States
  const [data, setData] = useState()
  const [params, setParams] = useState()
  const [alertOpen, setAlertOpen] = useState(false)
  const [checked, setChecked] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const newErrors = {}

    if (data?.range_min) {
      if (data.range_min > 8 || data.range_min < 0) {
        newErrors.range_min = {
          error: true,
          helperText: 'کمینه باید بین ۰ تا ۸ باشد'
        }
      }
    }

    if (data?.range_max) {
      if (data.range_max > 8 || data.range_max < 0) {
        newErrors.range_max = {
          error: true,
          helperText: 'بیشینه باید بین ۰ تا ۸ باشد'
        }
      }
    }

    if (data?.range_min && data?.range_max) {
      if (data.range_min > data.range_max) {
        newErrors.range_max = {
          error: true,
          helperText: 'بیشینه نمیتواند کوچکتر از کمینه باشد'
        }
      }
    }

    setErrors(newErrors)
  }, [data])

  const query = useQuery({
    queryKey: ['editCurrentPrefix', params],
    queryFn: async () => {
      const res = await client.get('/prefixes', {
        params: {
          page: 1,
          size: 1,
          ...params
        }
      })

      return res.data
    },
    placeholderData: keepPreviousData
  })

  useEffect(() => {
    const results = query.data?.results ?? []

    setChecked(true)

    if (results.length > 0 && data?.code && data?.region) {
      setAlertOpen(true)
      setData(results[0])
    }
  }, [query.data?.results])

  useEffect(() => {
    let newData = data

    if (data?.state) {
      if (!data?.region) {
        newData = { ...newData, region: cities.filter(city => city.state === data.state)[0].region }
      }

      const myCities = getCities(data.state)[0]

      if (myCities) {
        if (!data?.city || myCities.indexOf(data.city) === -1) {
          const city = getCities(data.state)[0]

          newData = { ...newData, city }
        }
      }
    }

    setData(newData)
  }, [data?.state])

  useEffect(() => {
    setData(initial)
  }, [initial])

  const handleLoad = () => {
    console.log({ data })

    if (data?.code) {
      setParams({ code: data.code, region: data.region })
    }
  }

  const handleClose = () => {
    setOpen(false)
  }

  const close = () => {
    let newData = { ...data }

    if (query.data?.results.length > 0) {
      const parent = query.data.results[0]

      newData = {
        ...newData,
        matched_parent: {
          id: parent.id,
          operator: parent.operator,
          range_min: parent.range_min,
          range_max: parent.range_max
        },
        matched_status: newData.matched_status || 'edit_prefix'
      }
    } else {
      newData = {
        ...newData,
        matched_status: newData.matched_status || 'edit_prefix'
      }
    }

    onSubmit(newData)
    setOpen(false)
  }

  const handleSubmit = async () => {
    if (checked) {
      close()
    } else {
      handleLoad()
      await query.refetch()

      if (query.data?.results.length === 0) {
        close()
      }
    }
  }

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
        ویرایش پیش شماره
        <Typography component='span' className='flex flex-col text-center'>
          برای ذخیره روی دکمه تایید کلیک کنید
        </Typography>
      </DialogTitle>
      <form onSubmit={e => e.preventDefault()}>
        <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <CustomTextField
                fullWidth
                label='بهره بردار'
                placeholder='شرکت بهره بردار'
                value={data?.operator}
                onChange={e => setData({ ...data, operator: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={5}>
              <CustomTextField
                fullWidth
                label='کد استان'
                placeholder='کد استان بدون ۰ ابتدا'
                type='number'
                value={data?.region}
                onChange={e => {
                  setData({ ...data, region: e.target.value })
                  setChecked(false)
                }}
              />
            </Grid>
            <Grid item xs={12} sm={5}>
              <CustomTextField
                fullWidth
                label='کد'
                placeholder='پیش شماره'
                type='number'
                value={data?.code}
                onChange={e => {
                  setData({ ...data, code: e.target.value })
                  setChecked(false)
                }}
              />
            </Grid>

            <Grid item xs={12} sm={2} className='justify-center items-end flex'>
              <Button
                variant='tonal'
                color='primary'
                type='reset'
                disabled={checked || !data?.code}
                onClick={handleLoad}
              >
                جستجو
              </Button>
            </Grid>

            <Grid item xs={12} sm={data?.state && data?.city ? 6 : 12}>
              <CustomTextField
                select
                fullWidth
                label='استان'
                value={data?.state}
                onChange={e => setData({ ...data, state: e.target.value })}
              >
                {cities
                  .map(city => city.state)
                  .map((city, index) => (
                    <MenuItem key={index} value={city}>
                      {city}
                    </MenuItem>
                  ))}
              </CustomTextField>
            </Grid>
            {data?.state && data?.city && (
              <Grid item xs={12} sm={6}>
                <CustomTextField
                  select
                  fullWidth
                  label='شهرستان'
                  value={data?.city}
                  onChange={e => setData({ ...data, city: e.target.value })}
                >
                  {getCities(data?.state).map((city, index) => (
                    <MenuItem key={index} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
            )}
            <Grid item xs={6} sm={3}>
              <CustomTextField
                fullWidth
                label='کمینه طول ارقام'
                type='number'
                placeholder='0'
                value={data?.range_min}
                onChange={e => setData({ ...data, range_min: e.target.value })}
                InputProps={{ inputProps: { min: 0, max: 8 } }}
                {...errors.range_min}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                fullWidth
                label='بیشینه طول ارقام'
                type='number'
                placeholder='0'
                value={data?.range_max}
                onChange={e => setData({ ...data, range_max: e.target.value })}
                InputProps={{ inputProps: { min: 0, max: 8 } }}
                {...errors.range_max}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='SC/PC'
                value={data?.scpc}
                onChange={e => setData({ ...data, scpc: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='نام مرکز'
                value={data?.center_name}
                onChange={e => setData({ ...data, center_name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                select
                fullWidth
                label='نوع مرکز'
                value={data?.center_type}
                onChange={e => setData({ ...data, center_type: e.target.value })}
              >
                {['LX', 'MOBILE', 'IN', 'CALL CENTER', 'FCP', 'SERVCO', 'MVNO'].map((type, index) => (
                  <MenuItem key={index} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          </Grid>
        </DialogContent>
        {query.isFetching && <LinearProgress />}
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
            انصراف
          </Button>
          <Button variant='tonal' color='success' disabled={!isEmpty(errors)} onClick={handleSubmit} type='submit'>
            تایید
          </Button>
        </DialogActions>
      </form>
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
            اطلاعات پیش شماره پیدا شد: <strong>{data?.operator}</strong> -{' '}
            <strong>
              {data?.range_max || 0}-{data?.range_min || 0}
            </strong>{' '}
            - <strong>{data?.center_name}</strong> - <strong>{data?.scpc}</strong> - <strong>{data?.state}</strong> -{' '}
            <strong>{data?.city}</strong>
            <br />
            برای رونویسی اطلاعات، روی دکمه تایید کلیک کنید.
          </DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button onClick={() => setAlertOpen(false)}>متوجه شدم</Button>
        </DialogActions>
      </Dialog>
    </Dialog>
  )
}

export default EditPrefixDialog
