import { useState } from 'react'

import { useRouter } from 'next/navigation'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, LinearProgress } from '@mui/material'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import CustomTextField from '@/@core/components/mui/TextField'
import client from '@/libs/api'
import { removeToken } from '@/libs/auth'

function ChangePassDialog({ showPassDialog, setShowPassDialog }) {
    const [password, setPassword] = useState({ new_password: '', old_password: '', confirm_new_password: '' })

    // const router = useRouter()
    // const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: async () => {

            if (password.new_password === password.confirm_new_password) {
                const res = await client.patch(`/auth/password`, { old_password: password.old_password, new_password: password.new_password })

                // removeToken()
                // queryClient.invalidateQueries({ queryKey: ['profile'] })
                // router.push('/login')

                toast.success('رمز عبور با موفقیت تغییر پیدا کرد.')
                setShowPassDialog(false)

                return res.data
            } else {
                toast.error(' رمز عبور با تکرار رمز عبور فرق میکند. ')

            }
        },
        onSuccess: () => {
        },
        onError: e => {
            toast.error('رمز عبور تغییر نکرد.لطفا دوباره تلاش کنید.')
            console.error(e)
        }
    })

    return (
        <Dialog
            open={showPassDialog}
            disableEscapeKeyDown
            maxWidth="sm"
            aria-labelledby='alert-dialog-title'
            aria-describedby='alert-dialog-description'
            onClose={(event, reason) => {
                if (reason !== 'backdropClick') {
                    setShowPassDialog(false)
                }
            }}
        >
            <DialogTitle id='alert-dialog-title' fontWeight={'900'}>تغییر رمز عبور</DialogTitle>
            <DialogContent>
                <Grid container spacing={6}>
                    <Grid item xs={12} sm={12}>
                        <CustomTextField
                            value={password.old_password || ''}
                            type='password'
                            size='medium'
                            fullWidth
                            label='رمز عبور قبلی'
                            onChange={e => setPassword(p => ({ ...p, old_password: e.target.value }))}
                        />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                        <CustomTextField
                            value={password.new_password || ''}
                            type='password'
                            size='medium'
                            fullWidth
                            label='رمز عبور جدید'
                            onChange={e => setPassword(p => ({ ...p, new_password: e.target.value }))}
                        />
                    </Grid>
                    <Grid item xs={12} sm={12}>
                        <CustomTextField
                            value={password.confirm_new_password || ''}
                            type='password'
                            fullWidth
                            size='medium'
                            label='تکرار رمز عبور جدید'
                            onChange={e => setPassword(p => ({ ...p, confirm_new_password: e.target.value }))}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions className=''>
                <Button
                    variant='outlined'
                    color='secondary'
                    fontWeight='bold'
                    disabled={mutation.isPending}
                    onClick={() => setShowPassDialog(false)}
                >
                    انصراف
                </Button>
                <Button
                    variant='outlined'
                    color='primary'
                    fontWeight='bold'
                    disabled={mutation.isPending}
                    onClick={() => {
                        mutation.mutate()
                    }}
                >
                    تایید
                </Button>
            </DialogActions>
            {mutation.isPending && <LinearProgress />}
        </Dialog>
    )
}

export default ChangePassDialog
