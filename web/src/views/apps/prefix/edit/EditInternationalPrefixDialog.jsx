'use client'

import { useEffect, useState } from 'react'

import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import { DialogContentText } from '@mui/material'

import { toast } from 'react-toastify'

import { LoadingButton } from '@mui/lab'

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

const EditInternationalPrefixDialog = ({
    open,
    setOpen,
    initial,
    onSubmit,
    queryFn,
    filterFn = (fieldName, queryResult) => true,
    override = true
}) => {
    // States
    const [data, setData] = useState({})
    const [alertOpen, setAlertOpen] = useState(false)
    const [found, setFound] = useState(null)
    const [errors, setErrors] = useState({})
    const [submitLoading, setSubmitLoading] = useState(false)
    const [checkedCode, setCheckedCode] = useState('.')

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

        if ((data?.range_min || data?.range_min === 0) && (data?.range_max || data?.range_max === 0)) {
            if (data.range_min > data.range_max) {
                newErrors.range_max = {
                    error: true,
                    helperText: 'بیشینه نمیتواند کوچکتر از کمینه باشد'
                }
            }
        }

        setErrors(newErrors)
    }, [data?.range_min, data?.range_max])

    useEffect(() => {
        let newData = data

        if (data?.state) {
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
        setFound(initial?.matched_parent)
        setCheckedCode(getFullCode(initial))
    }, [initial])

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

    const getSubmitData = () => {
        return found ? { ...data, matched_parent: found } : data
    }

    const handleReset = e => {
        e.preventDefault()
        setData(data => ({
            id: data.id,
            document: {},
            code: '',
            region: '',
            state: '',
            city: '',
            operator: '',
            system_type: '',
            center_type: '',
            center_name: '',
            scpc: '',
            range_min: 0,
            range_max: 0,
            description: ''
        }))
        setFound(null)
        setCheckedCode('.')
    }

    const submitAndClose = () => {
        onSubmit(getSubmitData())
        setFound(null)
        setCheckedCode('.')
        setOpen(false)
    }

    const onSubmitForm = async () => {
        if (isChecked() || !canSearch()) {
            submitAndClose()
        } else {
            const found = await onSearchClicked()

            if (!found) {
                submitAndClose()
            }
        }
    }

    const onSearchClicked = async () => {
        let result

        try {
            setSubmitLoading(true)
            result = await queryFn(getParams())
        } finally {
            setSubmitLoading(false)
        }

        setCheckedCode(getFullCode(data))

        if (result) {
            setData(data => ({
                ...result,
                operator: data.operator || result.operator,
                range_min: data.range_min || result.range_min,
                range_max: data.range_max || result.range_max,
                matched_status: null
            }))
            setFound(result)
            setAlertOpen(true)

            return true
        } else {
            setFound(null)
            toast.info('پیش شماره ای با این کد وجود ندارد')

            return false
        }
    }

    const onStateChange = newState => {
        const newData = { ...data, state: newState }
        const region = cities.filter(city => city.state === newState)[0]?.region

        if (region && !data?.region) {
            newData.region = region
        }

        setData(newData)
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
            <form
                onSubmit={e => {
                    e.preventDefault()
                    e.stopPropagation()
                }}
            >
                <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <CustomTextField
                                fullWidth
                                label='بهره بردار'
                                placeholder='شرکت بهره بردار'
                                disabled={filterFn('operator', found)}
                                value={data?.operator}
                                onChange={e => setData({ ...data, operator: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                label='کد منطقه'
                                placeholder='کد منطقه بدون ۰ ابتدا'
                                type='number'
                                disabled={filterFn('area_code', found)}
                                value={data?.area_code}
                                onChange={e => {
                                    setData({ ...data, area_code: e.target.value })
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                label='کد'
                                placeholder='پیش شماره'
                                type='number'
                                disabled={filterFn('code', found)}
                                value={data?.code}
                                onChange={e => {
                                    setData({ ...data, code: e.target.value })
                                }}
                            />
                        </Grid>

                        <Grid item xs={12} sm={data?.state && data?.city ? 6 : 12}>
                            <CustomTextField
                                select
                                fullWidth
                                label='کشور'
                                disabled={filterFn('country', found)}
                                value={data?.country || ''}
                                onChange={e => onStateChange(e.target.value)}
                            >
                                {cities
                                    .map(city => city.country)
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
                                    disabled={filterFn('city', found)}
                                    value={data?.city || ''}
                                    onChange={e => setData({ ...data, city: e.target.value })}
                                >
                                    {data?.city && data?.city != '' && (
                                        <MenuItem key={0} value={data?.city}>
                                            {data?.city}
                                        </MenuItem>
                                    )}
                                    {getCities(data?.state).map(
                                        (city, index) =>
                                            data?.city != city && (
                                                <MenuItem key={index + 1} value={city}>
                                                    {city}
                                                </MenuItem>
                                            )
                                    )}
                                </CustomTextField>
                            </Grid>
                        )}
                        <Grid item xs={6} sm={3}>
                            <CustomTextField
                                fullWidth
                                label='کمینه طول ارقام'
                                type='number'
                                placeholder='0'
                                disabled={filterFn('range_min', found)}
                                value={data?.range_min}
                                onChange={e => setData({ ...data, range_min: parseInt(e.target.value) })}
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
                                disabled={filterFn('range_max', found)}
                                onChange={e => setData({ ...data, range_max: parseInt(e.target.value) })}
                                InputProps={{ inputProps: { min: 0, max: 8 } }}
                                {...errors.range_max}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                label='مجموعه'
                                disabled={filterFn('type', found)}
                                value={data?.type}
                                onChange={e => setData({ ...data, type: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                label='زیر مجموعه'
                                disabled={filterFn('sub_type', found)}
                                value={data?.sub_type}
                                onChange={e => setData({ ...data, sub_type: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                select
                                fullWidth
                                label='مکان'
                                disabled={filterFn('location', found)}
                                value={data?.location || ''}
                                onChange={e => setData({ ...data, location: e.target.value })}
                            >
                            </CustomTextField>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                multiline
                                label='مرجع'
                                disabled={filterFn('ref_no', found)}
                                value={data?.ref_no}
                                onChange={e => setData({ ...data, ref_no: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                multiline
                                label='سند'
                                disabled={filterFn('doc_no', found)}
                                value={data?.doc_no}
                                onChange={e => setData({ ...data, doc_no: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                multiline
                                label='بروزرسانی'
                                disabled={filterFn('update', found)}
                                value={data?.update}
                                onChange={e => setData({ ...data, update: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12} sm={12}>
                            <CustomTextField
                                fullWidth
                                multiline
                                rows={3}
                                label='توضیحات'
                                disabled={filterFn('comment', found)}
                                value={data?.comment}
                                onChange={e => setData({ ...data, comment: e.target.value })}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions className='justify-start pbs-0 sm:pbe-16 sm:pli-16'>
                    <Button className='ml-auto' variant='outlined' color='primary' type='button' onClick={handleReset}>
                        بازگردانی
                    </Button>
                    <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
                        انصراف
                    </Button>
                    <Button
                        variant='tonal'
                        color='success'
                        type='submit'
                        disabled={!isEmpty(errors) || submitLoading || filterFn('submit', found)}
                        onClick={() => onSubmitForm()}
                    >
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
                {override ? (
                    <DialogTitle id='alert-dialog-title'>رونویسی پیش شماره؟</DialogTitle>
                ) : (
                    <DialogTitle id='alert-dialog-title'>پیش شماره از قبل وجود دارد!</DialogTitle>
                )}

                <DialogContent>
                    <DialogContentText id='alert-dialog-description'>
                        اطلاعات پیش شماره پیدا شد: <strong>{found?.operator}</strong> -{' '}
                        <strong>
                            {found?.range_max || 0}-{found?.range_min || 0}
                        </strong>{' '}
                        - <strong>{found?.center_name}</strong> - <strong>{found?.scpc}</strong> - <strong>{found?.state}</strong> -{' '}
                        <strong>{found?.city}</strong>
                        <br />
                        {override ? 'برای رونویسی اطلاعات، روی دکمه تایید کلیک کنید.' : 'امکان ویرایش پیش شماره وجود ندارد.'}
                    </DialogContentText>
                </DialogContent>
                <DialogActions className='dialog-actions-dense'>
                    <Button onClick={() => setAlertOpen(false)}>
                        {override ? 'تایید' : 'متوجه شدم'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Dialog>
    )
}

export default EditInternationalPrefixDialog
