'use client'

import { Suspense, useState } from 'react'

import { styled } from '@mui/material/styles'

import LazySVG from './LazySVG'
import { useSettings } from '@/@core/hooks/useSettings'

const StyledBackgroundPattern = styled('div')(({ theme, scale = 1 }) => ({
  '& .svg-container': {
    color: 'var(--mui-palette-background-surfaceContainerHighest)',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    zIndex: '-1',
    opacity: 0.15
  },
  '& .svg-container pattern': {
    scale: scale
  }
}))

function BackgroundPattern() {
  const { settings } = useSettings()

  console.log(settings.backgroundPattern)

  return (
    <StyledBackgroundPattern scale={settings.backgroundPattern?.scale ?? 1}>
      <Suspense>
        <LazySVG src={`/images/svg/${settings.backgroundPattern?.pattern}.svg`} className='svg-container' />
      </Suspense>
    </StyledBackgroundPattern>
  )
}

export default BackgroundPattern
