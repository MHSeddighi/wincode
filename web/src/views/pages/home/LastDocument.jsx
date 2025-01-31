'use client'

import Link from 'next/link'

import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

import classnames from 'classnames'

import { Button, Grid, IconButton, Skeleton } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { digitsEnToFa } from '@persian-tools/persian-tools'

import { useQuery } from '@tanstack/react-query'

import CustomAvatar from '@core/components/mui/Avatar'
import { getFullName } from '@/utils/name'
import { getInitials } from '@/utils/getInitials'
import client from '@/libs/api'

const getAvatar = params => {
  const { avatar, name } = params

  if (avatar) {
    return <CustomAvatar src={avatar} skin='light' size={24} />
  } else {
    return (
      <CustomAvatar skin='light' size={24}>
        {getInitials(name)}
      </CustomAvatar>
    )
  }
}

const LastDocument = ({ }) => {
  const theme = useTheme()

  const { data, isLoading } = useQuery({
    queryKey: ['lastDocument'],
    queryFn: async () => {
      const res = await client.get('/documents/last')

      return res.data
    }
  })

  return (
    <div
      className='rounded-lg overflow-hidden h-full'
      style={{
        borderRadius: '20px',
        background: 'linear-gradient(to left, var(--mui-palette-background-paper) 50%, #00000000)',
        border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
      }}
    >
      <div className='flex flex-col justify-between gap-7 position-relative h-full'>
        <div className='flex flex-row justify-between gap-7 items-center '>
          <CardHeader title='آخرین سند' titleTypographyProps={{ fontSize: 20, fontWeight: '600' }} />
        </div>
        <Grid className='is-full sm:is-[unset] mx-5 ' container gap={6} lg={12} style={{}}>
          <Grid items md={12} sm={12} xs={12} lg={12}>
            <div
              className='flex flex-row gap-5 rounded-4xl '
              style={{
                backdropFilter: 'blur(1px)'

                // border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
              }}
            >
              <CustomAvatar skin='light' variant='rounded' color='secondary' size={64}>
                <i className={classnames('tabler-phone-filled', 'text-[22px]')} />
              </CustomAvatar>
              <div className='flex flex-col justify-around'>
                <Typography variant='h6' fontWeight={'600'} color={'secondary'}>
                  پیش شماره موجود در سامانه
                </Typography>
                {isLoading ? (
                  <Skeleton variant='text'>
                    {' '}
                    <Typography variant='body2' color='text.primary'>
                      ۱۰۰
                    </Typography>
                  </Skeleton>
                ) : (
                  <Typography variant='body2' color='text.primary'>
                    {data?.prefix_count}
                  </Typography>
                )}
              </div>
            </div>
          </Grid>
          <Grid items md={12} sm={12} xs={12} lg={12} gap={30}>
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography variant='h2'>#1000</Typography>
              </Skeleton>
            ) : (
              <div
                className='flex flex-row gap-5 rounded-4xl '
                style={{
                  backdropFilter: 'blur(1px)'

                  // border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
                }}
              >
                <CustomAvatar skin='light' variant='rounded' color='secondary' size={64}>
                  <i className={classnames('tabler-number-123', 'text-[22px]')} />
                </CustomAvatar>
                <div className='flex flex-col justify-around'>
                  <Typography

                    // className='hover:text-blue-600'
                    variant='h6'
                    fontWeight={'600'}
                    color={'secondary'}
                  >{`شماره سند`}</Typography>
                  <Typography color='' variant='body2'>{`${data?.number ?? 0}#`}</Typography>
                </div>
              </div>
            )}
          </Grid>
          <Grid items md={12} sm={12} xs={12} lg={12} gap={30}>
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography variant='h5'>۵۵:۵۵ ۵۵/۵۵/۵۵</Typography>
              </Skeleton>
            ) : (
              <div
                className='flex flex-row gap-5 rounded-4xl '
                style={{
                  backdropFilter: 'blur(1px)'

                  // border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
                }}
              >
                <CustomAvatar skin='light' variant='rounded' color='secondary' size={64}>
                  <i className={classnames('tabler-calendar-plus', 'text-[22px]')} />
                </CustomAvatar>
                <div className='flex flex-col justify-around'>
                  <Typography variant='h6' fontWeight={'600'} color={'secondary'}>
                    تاریخ ایجاد
                  </Typography>
                  <Typography variant='body2'>{digitsEnToFa(data?.created_at ?? 0)}</Typography>
                </div>
              </div>
            )}
          </Grid>
          <Grid items md={12} sm={12} xs={12} lg={12} gap={30}>
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography variant='h5'>۵۵:۵۵ ۵۵/۵۵/۵۵</Typography>
              </Skeleton>
            ) : (
              <div
                className='flex flex-row gap-5 rounded-4xl '
                style={{
                  backdropFilter: 'blur(1px)'

                  // border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
                }}
              >
                <CustomAvatar skin='light' variant='rounded' color='secondary' size={64}>
                  <i className={classnames('tabler-calendar-filled', 'text-[22px]')} />
                </CustomAvatar>
                <div className='flex flex-col justify-around'>
                  <Typography variant='h6' fontWeight={'600'} color={'secondary'}>
                    تاریخ اجرا
                  </Typography>
                  <Typography variant='body2'>{digitsEnToFa(data?.exec_at ?? '-')}</Typography>
                </div>
              </div>
            )}
          </Grid>

          <Grid items md={12} sm={12} xs={12} lg={12} gap={30}>
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography>وضعیت اجرا</Typography>
              </Skeleton>
            ) : (
              <div className='flex flex-row gap-5'>
                <CustomAvatar skin='light' variant='rounded' color='secondary' size={64}>
                  <i className={classnames('tabler-player-play-filled', 'text-[22px]')} />
                </CustomAvatar>
                <div className='flex flex-col justify-around'>
                  <Typography variant='h6' fontWeight={'600'} color={'secondary'}>
                    وضعیت اجرا
                  </Typography>
                  <Typography variant='body2'>{data?.execution == 'executed' ? 'اجرا شده' : 'اجرا نشده '}</Typography>

                  {/* <IconButton className='bg-blue-100 rounded-lg'>
                      <i
                        className={ text-2xl`}
                      />
                    </IconButton> */}
                </div>
              </div>
            )}
          </Grid>
        </Grid>
        <div className=''>
          <Button
            className='w-full rounded-none'
            variant='contained'
            color='primary'
            size={'large'}
            href={`/documents/${data?.number ?? 0}`}
            startIcon={<i className='tabler-eye-search text-2xl' />}
          >
            مشاهده
          </Button>
        </div>
        {/* <Grid lg={4} className='p-5'>
          <div className='flex flex-row items-center gap-3 justify-between'>
            <div className='flex flex-col items-center gap-3 justify-start'>
              <div className='flex flex-col'>
                {isLoading ? (
                  <Skeleton variant='text'>
                    <Typography variant='body2' color='text.primary'>
                      نام و نام کاربر
                    </Typography>
                  </Skeleton>
                ) : (
                  <Typography variant='body2' color='text.primary'>
                    {getFullName(data?.creator)}
                  </Typography>
                )}
              </div>
              <div className='flex flex-row'>
                <Typography variant='h6' fontWeight={'600'} color={'secondary'}>
                  وضعیت اجرا
                </Typography>
                <IconButton className='bg-blue-100 rounded-lg'>
                  <i
                    className={`${data?.execution == 'executed' ? 'tabler-check  text-success' : 'tabler-x  text-error '} text-2xl`}
                  />
                </IconButton>
              </div>
            </div>
            {isLoading ? (
              <Skeleton variant='circular'>
                <CustomAvatar skin='light' size={34} />
              </Skeleton>
            ) : (
              <div
                className='rounded-lg flex items-center justify-center'
                style={{ width: '100px', height: '100px', background: theme.palette.primary.light }}
              >
                <div
                  className='rounded-full flex items-center justify-center'
                  style={{ width: '60px', height: '60px', background: theme.palette.primary.dark }}
                >
                  {getAvatar({ avatar: data?.creator?.avatar, name: getFullName(data?.creator) })}
                </div>
              </div>
            )}
          </div>
        </Grid> */}
      </div>
    </div>
  )
}

export default LastDocument
