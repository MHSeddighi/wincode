'use client'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

// Third Party Imports
import classnames from 'classnames'

// Components Imports
import { Skeleton } from '@mui/material'
import { digitsEnToFa } from '@persian-tools/persian-tools'

// Util Imports
import { useQuery } from '@tanstack/react-query'

import CustomAvatar from '@core/components/mui/Avatar'
import { getFullName } from '@/utils/name'
import { getInitials } from '@/utils/getInitials'
import client from '@/libs/api'

// Styled Component Imports

const getAvatar = params => {
  const { avatar, name } = params

  if (avatar) {
    return <CustomAvatar src={avatar} skin='light' size={34} />
  } else {
    return (
      <CustomAvatar skin='light' size={34}>
        {getInitials(name)}
      </CustomAvatar>
    )
  }
}

const LastDocument = ({}) => {
  const { data, isLoading } = useQuery({
    queryKey: ['lastDocument'],
    queryFn: async () => {
      const res = await client.get('/documents/last')

      return res.data
    }
  })

  return (
    <Card>
      <CardHeader title='آخرین سند' />
      <CardContent className='flex flex-col justify-between gap-7'>
        <div className='flex flex-col gap-6 is-full sm:is-[unset]'>
          <div className='flex flex-col'>
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography variant='h2'>#1000</Typography>
              </Skeleton>
            ) : (
              <Typography
                component={Link}
                href={`/documents/${data?.number ?? 0}`}
                color='primary'
                variant='h2'
              >{`${data?.number ?? 0}#`}</Typography>
            )}
            {isLoading ? (
              <Skeleton variant='text'>
                <Typography>۵۵:۵۵ ۵۵/۵۵/۵۵</Typography>
              </Skeleton>
            ) : (
              <Typography>{digitsEnToFa(data?.created_at ?? 0)}</Typography>
            )}
          </div>
          <div className='flex flex-col gap-4 is-full'>
            <div className='flex items-center gap-4'>
              <CustomAvatar skin='light' variant='rounded' color='primary' size={34}>
                <i className={classnames('tabler-number-123', 'text-[22px]')} />
              </CustomAvatar>
              <div className='flex flex-col'>
                {isLoading ? (
                  <Skeleton variant='text'>
                    {' '}
                    <Typography className='font-medium' color='text.primary'>
                      ۱۰۰
                    </Typography>
                  </Skeleton>
                ) : (
                  <Typography className='font-medium' color='text.primary'>
                    {data?.prefix_count}
                  </Typography>
                )}
                <Typography variant='body2'>پیش شماره</Typography>
              </div>
            </div>
          </div>
        </div>
        <div className='flex items-center gap-2.5'>
          <div className='flex items-center gap-3'>
            {isLoading ? (
              <Skeleton variant='circular'>
                <CustomAvatar skin='light' size={34} />
              </Skeleton>
            ) : (
              getAvatar({ avatar: data.creator.avatar, name: getFullName(data.creator) })
            )}
            <div className='flex flex-col'>
              {isLoading ? (
                <Skeleton variant='text'>
                  <Typography className='font-medium' color='text.primary'>
                    نام و نام کاربر
                  </Typography>
                </Skeleton>
              ) : (
                <Typography className='font-medium' color='text.primary'>
                  {getFullName(data.creator)}
                </Typography>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default LastDocument
