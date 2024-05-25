'use client'

import Avatar from '@mui/material/Avatar'

import { getInitials } from '@/utils/getInitials'
import { getFullName } from '@/utils/name'

const PersonAvatar = ({ user }) => {
  if (user?.avatar) {
    console.log('avatar', user?.avatar)

    return <Avatar alt={getFullName(user) ?? 'User'} src={user.avatar} />
  } else if (!!user && getFullName(user)) {
    console.log('initials', getInitials(getFullName(user)))

    return <Avatar>{getInitials(getFullName(user))}</Avatar>
  }

  console.log('default')

  return <Avatar />
}

export default PersonAvatar
