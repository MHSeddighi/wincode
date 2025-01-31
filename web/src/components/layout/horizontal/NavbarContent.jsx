'use client'

import classnames from 'classnames'

import { styled, Typography } from '@mui/material'

import NavToggle from './NavToggle'
import Logo from '@components/layout/shared/Logo'
import ModeDropdown from '@components/layout/shared/ModeDropdown'
import UserDropdown from '@components/layout/shared/UserDropdown'

import useHorizontalNav from '@menu/hooks/useHorizontalNav'

import { horizontalLayoutClasses } from '@layouts/utils/layoutClasses'
import Customizer from '@/@core/components/customizer'

const StyledNavbarContent = styled('div')(({ theme }) => ({
  // display: 'flex',
  // alignItems: 'center',
  // justifyContent: 'space-between',
  // gap: '4px'
}))

const NavbarContent = () => {
  // Hooks
  const { isBreakpointReached } = useHorizontalNav()

  return (
    <StyledNavbarContent
      className={classnames(horizontalLayoutClasses.navbarContent, 'flex items-center justify-between gap-4 is-full')}
    >
      <div className='flex items-center gap-4'>
        <NavToggle />
        {/* Hide Logo on Smaller screens */}
        {!isBreakpointReached && <Logo />}
      </div>
      <div className='flex items-center gap-4'>
        <Typography className='text-xs sm:text-lg' sx={{ fontWeight: '600' }}>
          سامانه نامبرینگ شرکت ارتباطات زیرساخت
        </Typography>
      </div>
      <div className='flex items-center gap-3'>
        <ModeDropdown />
        <UserDropdown />
      </div>
    </StyledNavbarContent>
  )
}

export default NavbarContent
