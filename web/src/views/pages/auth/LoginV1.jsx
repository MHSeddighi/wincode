'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import { useRouter } from 'next/navigation'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'

// Component Imports
import { useForm } from 'react-hook-form'

import axios from 'axios'

import { toast } from 'react-toastify'

import { useQueryClient } from '@tanstack/react-query'

import Logo from '@components/layout/shared/Logo'
import CustomTextField from '@core/components/mui/TextField'

import { storeToken } from '@/libs/auth'

// Styled Component Imports
import AuthIllustrationWrapper from './AuthIllustrationWrapper'

const LoginV1 = () => {
  // States
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  // Hooks
  const handleClickShowPassword = () => setIsPasswordShown(show => !show)

  const onSubmit = async data => {
    setLoading(true)

    try {
      const res = await axios.post('/api/auth/token', data)

      storeToken(res.data)
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('با موفقیت وارد شدید')
      router.replace('/home')
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        toast.error('نام کاربری یا رمز عبور اشتباه است')
      } else {
        toast.error('خطای ناشناخته ای رخ داد')
      }
    }

    setLoading(false)
  }

  return (
    <AuthIllustrationWrapper>
      <Card className='flex flex-col sm:is-[450px]'>
        <CardContent className='sm:!p-12'>
          <div className='flex justify-center mbe-6'>
            <Logo size={50} />
          </div>
          <div className='flex flex-col gap-1 mbe-6'>
            <Typography variant='h5'>
              به سامانه جامع تعریف و بازنشانی پیش شماره های ارتباطی شرکت ارتباطات زیرساخت خوش آمدید
            </Typography>
            <Typography>لطفا وارد حساب کاربری خود شوید</Typography>
          </div>
          <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
            <CustomTextField
              {...register('username', { required: true })}
              autoFocus
              fullWidth
              label='نام کاربری'
              placeholder='نام کاربری را وارد کنید'
              {...(errors.username && {
                error: true,
                helperText: 'نام کاربری الزامی است'
              })}
            />
            <CustomTextField
              {...register('password', { required: true })}
              fullWidth
              label='کلمه عبور'
              placeholder='············'
              id='outlined-adornment-password'
              type={isPasswordShown ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton edge='end' onClick={handleClickShowPassword} onMouseDown={e => e.preventDefault()}>
                      <i className={isPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                    </IconButton>
                  </InputAdornment>
                )
              }}
              {...(errors.password && {
                error: true,
                helperText: 'کلمه عبور الزامی است'
              })}
            />
            {/* <div className='flex justify-between items-center gap-x-3 gap-y-1 flex-wrap'>
              <FormControlLabel control={<Checkbox />} label='Remember me' />
              <Typography
                className='text-end'
                color='primary'
                component={Link}
                href='pages/auth/forgot-password-v1'
              >
                Forgot password?
              </Typography>
            </div> */}
            <Button fullWidth variant='contained' type='submit' disabled={loading}>
              {loading && <CircularProgress className='mx-2' size={20} color='inherit' />}
              ورود به حساب
            </Button>
            {/* <div className='flex justify-center items-center flex-wrap gap-2'>
              <Typography>New on our platform?</Typography>
              <Typography component={Link} href='pages/auth/register-v1' color='primary'>
                Create an account
              </Typography>
            </div> */}
            {/* <Divider className='gap-2 text-textPrimary'>or</Divider>
            <div className='flex justify-center items-center gap-1.5'>
              <IconButton className='text-facebook' size='small'>
                <i className='tabler-brand-facebook-filled' />
              </IconButton>
              <IconButton className='text-twitter' size='small'>
                <i className='tabler-brand-twitter-filled' />
              </IconButton>
              <IconButton className='text-textPrimary' size='small'>
                <i className='tabler-brand-github-filled' />
              </IconButton>
              <IconButton className='text-error' size='small'>
                <i className='tabler-brand-google-filled' />
              </IconButton>
            </div> */}
          </form>
        </CardContent>
      </Card>
    </AuthIllustrationWrapper>
  )
}

export default LoginV1
