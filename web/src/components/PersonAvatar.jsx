'use client'

import Avatar from '@mui/material/Avatar'

import { getInitials } from '@/utils/getInitials'
import { getFullName } from '@/utils/name'

const PersonAvatar = ({ user }) => {
  if (user?.avatar) {
    return <Avatar alt={getFullName(user) ?? 'User'} src={user.avatar} />
  } else if (!!user && getFullName(user)) {
    return <Avatar>{getInitials(getFullName(user))}</Avatar>
  }

  return <Avatar />
}

export default PersonAvatar
