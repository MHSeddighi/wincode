import { useState } from 'react'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, LinearProgress } from '@mui/material'

import { useMutation } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import CustomTextField from '@/@core/components/mui/TextField'
import client from '@/libs/api'
import Typography from '@mui/material/Typography'

function ChangePassDialog({ showPassDialog, setShowPassDialog }) {
  const [password, setPassword] = useState({ new_password: '', old_password: '', confirm_new_password: '' })

  // const router = useRouter()
  // const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async () => {
      if (password.new_password === password.confirm_new_password) {
        const res = await client.patch(`/auth/password`, {
          old_password: password.old_password,
          new_password: password.new_password
        })

        toast.success('رمز عبور با موفقیت تغییر کرد')
        setPassword({ new_password: '', old_password: '', confirm_new_password: '' })
        setShowPassDialog(false)

        return res.data
      } else {
        toast.error(' رمز عبور با تکرار رمز عبور یکسان نیست')
      }
    },
    onSuccess: () => {},
    onError: e => {
      if (Array.isArray(e.response.data.new_password)) {
        toast.error(e.response.data.new_password.join('\n'))
      } else {
        toast.error('مشکلی پیش امده است.')
      }

      console.error(e)
    }
  })

  return (
    <Dialog
      open={showPassDialog}
      maxWidth='sm'
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      onClose={(event, reason) => {
        if (reason !== 'backdropClick') {
          setShowPassDialog(false)
        }
      }}
    >
      <form
        onSubmit={e => {
          e.preventDefault()
          mutation.mutate()
        }}
      >
        <DialogTitle id='alert-dialog-title' fontWeight={'900'}>
          تغییر رمز عبور
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={6}>
            <Grid item xs={12} sm={12}>
              <CustomTextField
                name='old_password'
                value={password.old_password || ''}
                type='password'
                size='medium'
                fullWidth
                label='رمز عبور فعلی'
                onChange={e => setPassword(p => ({ ...p, old_password: e.target.value }))}
              />{' '}
            </Grid>
            <Grid item xs={12} sm={12}>
              <CustomTextField
                name='new_password'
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
                name='confirm_new_password'
                value={password.confirm_new_password || ''}
                type='password'
                fullWidth
                size='medium'
                label='تکرار رمز عبور جدید'
                onChange={e => setPassword(p => ({ ...p, confirm_new_password: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12} className='flex flex-col gap-4'>
              <Typography variant='h6'>نیازمندی های رمز عبور:</Typography>
              <div className='flex flex-col gap-4'>
                <div className='flex items-center gap-2.5'>
                  <i className='tabler-circle-filled text-[8px]' />
                  نمیتواند شبیه به نام کاربری باشد
                </div>
                <div className='flex items-center gap-2.5'>
                  <i className='tabler-circle-filled text-[8px]' />
                  باید حداقل شامل ۸ کاراکتر باشد
                </div>
                <div className='flex items-center gap-2.5'>
                  <i className='tabler-circle-filled text-[8px]' />
                  نباید رایج یا از رمز عبور های متداول باشد (مثلا ۱۲۳۴۵۶۷۸)
                </div>
                <div className='flex items-center gap-2.5'>
                  <i className='tabler-circle-filled text-[8px]' />
                  باید حداقل شامل یک حرف باشد
                </div>
              </div>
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
          <Button variant='outlined' color='primary' fontWeight='bold' disabled={mutation.isPending} type='submit'>
            تایید
          </Button>
        </DialogActions>
      </form>
      {mutation.isPending && <LinearProgress />}
    </Dialog>
  )
}

export default ChangePassDialog
