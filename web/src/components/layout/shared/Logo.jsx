'use client'

// React Imports
import { useEffect, useRef } from 'react'

// Next Imports
// import Img from 'next/image'
import Link from 'next/link'

// Third-party Imports
import styled from '@emotion/styled'

// Component Imports
import { useTheme } from '@mui/material/styles'

import VuexyLogo from '@core/svg/Logo'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSettings } from '@core/hooks/useSettings'

const LogoText = styled.span`
  font-size: 1.375rem;
  line-height: 1.09091;
  font-weight: 700;
  letter-spacing: 0.25px;
  color: var(--mui-palette-text-primary);
  transition: ${({ transitionDuration }) =>
    `margin-inline-start ${transitionDuration}ms ease-in-out, opacity ${transitionDuration}ms ease-in-out`};

  ${({ isHovered, isCollapsed }) =>
    isCollapsed && !isHovered ? 'opacity: 0; margin-inline-start: 0;' : 'opacity: 1; margin-inline-start: 12px;'}
`

const Logo = ({ size, style }) => {
  // Refs
  const logoTextRef = useRef(null)

  // Hooks
  const { isHovered, transitionDuration } = useVerticalNav()
  const { settings } = useSettings()
  const theme = useTheme()

  // Vars
  const { layout } = settings

  useEffect(() => {
    if (layout !== 'collapsed') {
      return
    }

    if (logoTextRef && logoTextRef.current) {
      if (layout === 'collapsed' && !isHovered) {
        logoTextRef.current?.classList.add('hidden')
      } else {
        logoTextRef.current.classList.remove('hidden')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, layout])

  // You may return any JSX here to display a logo in the sidebar header
  // return <Img src='/next.svg' width={100} height={25} alt='logo' /> // for example
  return (
    <Link href='/' className='flex items-center'>
      {/* <VuexyLogo className='text-2xl text-primary' /> */}
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50' width={size || 36} style={style}>
        <path
          opacity={1}
          fillRule='evenodd'
          clipRule='evenodd'
          fill={theme.palette.primary.main}
          d='M 20.5,-0.5 C 22.8333,-0.5 25.1667,-0.5 27.5,-0.5C 31.9612,0.544759 35.9612,2.54476 39.5,5.5C 38.0695,5.57918 36.7362,5.24585 35.5,4.5C 34.4777,4.85549 33.811,5.52216 33.5,6.5C 32.5084,6.32842 31.8417,6.66175 31.5,7.5C 29.4862,7.39151 27.8195,8.05817 26.5,9.5C 24.847,9.6596 23.5137,10.3263 22.5,11.5C 14.1836,14.648 8.85029,20.4813 6.5,29C 6.69615,30.8784 7.02949,32.7117 7.5,34.5C 8.12236,36.1216 9.12236,37.4549 10.5,38.5C 10.5,39.1667 10.5,39.8333 10.5,40.5C 10.4431,41.609 10.1098,42.609 9.5,43.5C 2.1973,37.2748 -0.802703,29.2748 0.5,19.5C 3.53221,9.13442 10.1989,2.46775 20.5,-0.5 Z'
        />
        <path
          opacity={1}
          fillRule='evenodd'
          clipRule='evenodd'
          fill={theme.palette.primary.main}
          d='M 39.5,5.5 C 44.7983,9.09277 47.7983,14.0928 48.5,20.5C 48.693,24.5662 48.3597,28.5662 47.5,32.5C 43.9692,41.3674 37.6358,47.0341 28.5,49.5C 25.5,49.5 22.5,49.5 19.5,49.5C 14.5935,47.0831 14.2602,43.9164 18.5,40C 20.0249,38.9914 21.6916,38.4914 23.5,38.5C 23.5,36.1667 23.5,33.8333 23.5,31.5C 24.1174,31.3893 24.6174,31.056 25,30.5C 25.1909,32.7078 25.6909,34.7078 26.5,36.5C 28.8056,36.0074 31.139,35.6741 33.5,35.5C 33.5,33.1667 33.5,30.8333 33.5,28.5C 32.1667,28.5 30.8333,28.5 29.5,28.5C 27.3023,28.5912 26.9689,27.9245 28.5,26.5C 29.7079,25.7659 31.0413,25.4326 32.5,25.5C 33.8333,22.8333 33.8333,20.1667 32.5,17.5C 32.5,16.5 32.5,15.5 32.5,14.5C 33.4731,12.0521 33.8064,9.38544 33.5,6.5C 33.811,5.52216 34.4777,4.85549 35.5,4.5C 36.7362,5.24585 38.0695,5.57918 39.5,5.5 Z'
        />
        <path
          opacity={1}
          fillRule='evenodd'
          clipRule='evenodd'
          fill={theme.palette.primary.main}
          d='M 26.5,9.5 C 26.1924,11.924 26.5258,14.2573 27.5,16.5C 29.0754,15.5435 30.742,14.8769 32.5,14.5C 32.5,15.5 32.5,16.5 32.5,17.5C 31.8333,17.5 31.5,17.8333 31.5,18.5C 29.8828,19.038 28.2161,19.3713 26.5,19.5C 25.9898,22.3878 26.6565,24.7211 28.5,26.5C 26.9689,27.9245 27.3023,28.5912 29.5,28.5C 26.8285,30.3473 25.8285,33.014 26.5,36.5C 25.6909,34.7078 25.1909,32.7078 25,30.5C 24.6174,31.056 24.1174,31.3893 23.5,31.5C 15.988,33.967 12.6547,38.967 13.5,46.5C 11.739,45.9649 10.4057,44.9649 9.5,43.5C 10.1098,42.609 10.4431,41.609 10.5,40.5C 11.1174,40.6107 11.6174,40.944 12,41.5C 13.4678,35.3611 17.1345,31.0277 23,28.5C 23.4955,26.5273 23.6621,24.5273 23.5,22.5C 17.6766,24.3172 13.3433,27.9838 10.5,33.5C 9.66175,33.1583 9.32842,32.4916 9.5,31.5C 10.5256,28.6277 12.1923,26.1277 14.5,24C 17.4185,22.2912 20.2518,20.4579 23,18.5C 23.7958,15.9615 23.6291,13.6282 22.5,11.5C 23.5137,10.3263 24.847,9.6596 26.5,9.5 Z'
        />
      </svg>
      <LogoText
        ref={logoTextRef}
        isHovered={isHovered}
        isCollapsed={layout === 'collapsed'}
        transitionDuration={transitionDuration}
      >
        {themeConfig.templateName}
      </LogoText>
    </Link>
  )
}

export default Logo
