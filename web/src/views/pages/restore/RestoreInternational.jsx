'use client'

import { useState } from 'react'

import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogContentText from '@mui/material/DialogContentText'
import LinearProgress from '@mui/material/LinearProgress'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import Markdown from 'react-markdown'
import Typography from '@mui/material/Typography'

import FileUploaderSingle from '@/components/FileUploaderSingle'

import client from '@/libs/api'

const RestoreInternational = () => {
    const [showAlert, setShowAlert] = useState(false)
    const [files, setFiles] = useState([])

    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: async file => {
            const data = new FormData()

            data.append('file', file)

            /* EDIT THIS LINE: Change route */
            const res = await client.post('/documents/restore', data)

            return res.data
        },
        onSuccess: () => {
            toast.success('بازنشانی پیش شماره های بین الملل با موفقیت انجام شد')
            queryClient.invalidateQueries({ queryKey: ['documents'] })
        },
        onError: e => {
            toast.error('خطا در بازنشانی پیش شماره های بین الملل')
            console.error(e)
        }
    })

    const onSelectFiles = files => {
        setFiles(files)
        setShowAlert(true)
    }

    return (
        <Grid container spacing={6} className='relative'>
            <Grid item xs={12}>
                <Card>
                    <CardHeader
                        title='بازنشانی پیش شماره های بین املل'
                        avatar={<i className='tabler-reorder text-textSecondary' />}
                        titleTypographyProps={{ variant: 'h5' }}
                    />
                    <CardContent>
                        <FileUploaderSingle
                            accept={{
                                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                                'application/vnd.ms-excel': ['.xls']
                            }}
                            title='پایگاه داده پیش شماره های بین الملل را اینجا رها کنید.'
                            multiple={false}
                            onSelect={onSelectFiles}
                        />
                    </CardContent>
                </Card>
                {/* <Dialog
                    open={showAlert}
                    disableEscapeKeyDown
                    aria-labelledby='alert-dialog-title'
                    aria-describedby='alert-dialog-description'
                    onClose={(event, reason) => {
                        if (reason !== 'backdropClick') {
                            setShowAlert(false)
                        }
                    }}
                >
                    {/* <DialogTitle id='alert-dialog-title'>بازنشانی تمام اطلاعات؟</DialogTitle>
                    <DialogContent>
                        <DialogContentText id='alert-dialog-description'>
                            با ادامه این عملیات، اطلاعات تمام <strong>اسناد، پیش شماره ها و بهره برداران</strong> موجود در سامانه حذف
                            شده، و اطلاعات جدید جایگزین میشوند.
                        </DialogContentText>
                    </DialogContent>
                 <DialogActions className='dialog-actions-dense'>
                        {!mutation.isSuccess && (
                            <Button disabled={mutation.isPending} onClick={() => setShowAlert(false)}>
                                انصراف
                            </Button>
                        )}
                        {mutation.isSuccess ? (
                            <Button
                                disabled={mutation.isPending}
                                onClick={() => {
                                    setShowAlert(false)
                                    mutation.reset()
                                }}
                            >
                                بستن
                            </Button>
                        ) : (
                            <Button
                                disabled={mutation.isPending}
                                onClick={() => {
                                    mutation.mutate(files[0])
                                }}
                            >
                                تایید
                            </Button>
                        )}
                    </DialogActions>
                    {mutation.isPending && <LinearProgress />}
                    {mutation.isSuccess && (
                        <Accordion>
                            <AccordionSummary id='panel-header-1' aria-controls='panel-content-1'>
                                <Typography>مشاهده نتیجه</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Markdown>{mutation.data?.report}</Markdown>
                            </AccordionDetails>
                        </Accordion>
                    )}
                </Dialog> */}
            </Grid>
            {/* <Grid item xs={12}></Grid> */}
        </Grid>
    )
}

export default RestoreInternational
