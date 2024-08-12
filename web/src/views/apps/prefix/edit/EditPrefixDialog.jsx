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
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import { DialogContentText, useTheme } from '@mui/material'

// Component Imports
import { useQuery } from '@tanstack/react-query'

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
  const [params, setParams] = useState({})
  const [alertOpen, setAlertOpen] = useState(false)
  const [checked, setChecked] = useState(false)
  const [errors, setErrors] = useState({})
  const [submitLoading, setSubmitLoading] = useState(false)
  const theme = useTheme()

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
    enabled: false,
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

    // placeholderData: keepPreviousData
  })

  useEffect(() => {
    let newData = data

    if (data?.state) {
      // if (!data?.region) {
      //   newData = { ...newData, region: cities.filter(city => city.state === data.state)[0].region }
      // }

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
    setData({ ...initial })
  }, [initial])

  const getParams = () => {
    var paramData = {}

    if (data?.code) {
      paramData = { ...paramData, code: data?.code }
    }

    if (data?.region) {
      paramData = { ...paramData, region: data?.region }
    }

    setParams(paramData)

    return paramData
  }

  const handleClose = () => {
    setOpen(false)
  }

  const getNewData = (prevData = data) => {
    let newData = { ...prevData }

    let matched_status = newData.matched_status || 'edit_prefix'

    if (newData?.prefixFound) {
      if (newData.operator != initial.operator) {
        if (newData.range_min != initial.range_min || newData.range_max != initial.range_max) {
          matched_status = 'new_prefix'
        } else {
          matched_status = 'operator_change'
        }
      }
    }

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
        matched_status: matched_status
      }
    } else {
      newData = {
        ...newData,
        matched_status: matched_status
      }
    }

    return newData
  }

  const handleSubmit = async (e, { callFrom = 'submit' }) => {
    e.preventDefault();
    e.stopPropagation();

    switch (callFrom) {
      case 'submit':
        onSubmitForm();
        break;
      case 'search':
        onSearchClicked();
        break;
    }
  }

  const handleReset = (e) => {
    e.preventDefault();
    setData(data => ({
      "id": data.id,
      "document": {},
      "code": "",
      "region": "",
      "state": "",
      "city": "",
      "operator": "",
      "system_type": "",
      "center_type": "",
      "center_name": "",
      "scpc": "",
      "range_min": 0,
      "range_max": 0,
      "matched_status": "",
      "description": "",
      "prefixFound": false
    }))
    setParams({})
    setChecked(false)
  }

  const onSubmitForm = async () => {
    var p = getParams();

    if (checked) {
      onSubmit(getNewData())
      setOpen(false)
    } else if (p?.code || p?.region) {
      setSubmitLoading(true)

      const res = await client.get('/prefixes', {
        params: {
          page: 1,
          size: 1,
          ...getParams()
        }
      }).finally(() => {
        setSubmitLoading(false)
      });


      const results = res.data?.results ?? []

      if (results.length > 0) {
        setData({ ...results[0], prefixFound: true })
        setChecked(true)
        setAlertOpen(true)
        onSubmit(getNewData({ ...results[0], prefixFound: true }))
      } else {
        onSubmit(getNewData({ ...d, prefixFound: false }))
        setData((d) => ({ ...d, prefixFound: false }))
        setOpen(false)
      }
    } else {
      onSubmit(getNewData())
      setOpen(false)
    }

  }

  const onSearchClicked = async () => {
    const res = await client.get('/prefixes', {
      params: {
        page: 1,
        size: 1,
        ...getParams()
      }
    });

    const results = res.data?.results ?? []

    if (results.length > 0) {
      setData({ ...results[0], prefixFound: true })
      setChecked(true)
      setAlertOpen(true)
    } else {
      setData((d) => ({ ...d, prefixFound: false }))
      toast.error('پیش شماره ای بااین کد وجود ندارد')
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
      <form onSubmit={e => { e.preventDefault(); e.stopPropagation(); }}>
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
                disabled={data?.prefixFound || false}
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
                disabled={data?.prefixFound || false}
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
                type='button'
                disabled={checked || !data?.code || data?.prefixFound}
                onClick={(e) => handleSubmit(e, { callFrom: 'search' })}
              >
                جستجو
              </Button>
            </Grid>

            <Grid item xs={12} sm={data?.state && data?.city ? 6 : 12}>
              <CustomTextField
                select
                fullWidth
                label='استان'
                disabled={data?.prefixFound || false}
                value={data?.state || ''}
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
                  disabled={data?.prefixFound || false}
                  value={data?.city || ''}
                  onChange={e => setData({ ...data, city: e.target.value })}
                >
                  {(data?.city && data?.city != '') && <MenuItem key={0} value={data?.city}>
                    {data?.city}
                  </MenuItem>}
                  {getCities(data?.state).map((city, index) => (
                    data?.city != city && <MenuItem key={index + 1} value={city}>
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
                disabled={data?.prefixFound || false}
                value={data?.scpc}
                onChange={e => setData({ ...data, scpc: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                fullWidth
                label='نام مرکز'
                disabled={data?.prefixFound || false}
                value={data?.center_name}
                onChange={e => setData({ ...data, center_name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <CustomTextField
                select
                fullWidth
                label='نوع مرکز'
                disabled={data?.prefixFound || false}
                value={data?.center_type || ''}
                onChange={e => setData({ ...data, center_type: e.target.value })}
              >
                {["LX", "MOBILE", "IN", "CALL CENTER", "FCP", "SERVCO", "MVNO"].map((type, index) => (
                  <MenuItem key={index} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          </Grid>
        </DialogContent>
        {query.isFetching && <LinearProgress />}
        <DialogActions className='justify-start pbs-0 sm:pbe-16 sm:pli-16'>
          <Button className="ml-auto" variant='outlined' color='primary' type='button' onClick={handleReset}>
            بازگردانی
          </Button>
          <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
            انصراف
          </Button>
          <Button variant='tonal' color='success' type='submit' disabled={!isEmpty(errors) || submitLoading} onClick={(e) => handleSubmit(e, { callFrom: 'submit' })}>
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
    </Dialog >
  )
}

export default EditPrefixDialog
