'use client'

import classnames from 'classnames'

import { styled, Typography } from '@mui/material'

import NavToggle from './NavToggle'
import ModeDropdown from '@components/layout/shared/ModeDropdown'
import UserDropdown from '@components/layout/shared/UserDropdown'

import { verticalLayoutClasses } from '@layouts/utils/layoutClasses'

const StyledNavbarContent = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '4px'
}))

const NavbarContent = () => {
  return (
    <StyledNavbarContent className={classnames(verticalLayoutClasses.navbarContent, 'is-full')}>
      <div className='flex items-center gap-4'>
        <NavToggle />
        <ModeDropdown />
      </div>
      <div className='flex items-center gap-4'>
        <Typography className='text-xs sm:text-lg' sx={{ fontWeight: '600' }}>
          سامانه نامبرینگ شرکت ارتباطات زیرساخت
        </Typography>
      </div>
      <div className='flex items-center'>
        <UserDropdown />
      </div>
    </StyledNavbarContent>
  )
}

export default NavbarContent
