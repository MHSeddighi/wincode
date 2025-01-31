'use client'

import { useRef, useState } from 'react'

import { usePathname } from 'next/navigation'

import Chip from '@mui/material/Chip'
import Fade from '@mui/material/Fade'
import Paper from '@mui/material/Paper'
import Popper from '@mui/material/Popper'
import { useTheme } from '@mui/material/styles'
import ClickAwayListener from '@mui/material/ClickAwayListener'

import classnames from 'classnames'
import { useDebounce, useMedia } from 'react-use'
import { HexColorInput, HexColorPicker } from 'react-colorful'
import PerfectScrollbar from 'react-perfect-scrollbar'

import { Slider } from '@mui/material'

import LayoutVertical from '@core/svg/LayoutVertical'
import LayoutHorizontal from '@core/svg/LayoutHorizontal'

import primaryColorConfig from '@configs/primaryColorConfig'

import { useSettings } from '@core/hooks/useSettings'

import styles from './styles.module.css'
import LazySVG from '@/assets/svg/LazySVG'

const getLocalePath = (pathName, locale) => {
  if (!pathName) return '/'
  const segments = pathName.split('/')

  segments[1] = locale

  return segments.join('/')
}

const DebouncedColorPicker = props => {
  // Props
  const { settings, isColorFromPrimaryConfig, handleChange } = props

  // States
  const [debouncedColor, setDebouncedColor] = useState(settings.primaryColor ?? primaryColorConfig[0].main)

  // Hooks
  useDebounce(() => handleChange('primaryColor', debouncedColor), 200, [debouncedColor])

  return (
    <>
      <HexColorPicker
        color={!isColorFromPrimaryConfig ? settings.primaryColor ?? primaryColorConfig[0].main : '#eee'}
        onChange={setDebouncedColor}
      />
      <HexColorInput
        className={styles.colorInput}
        color={!isColorFromPrimaryConfig ? settings.primaryColor ?? primaryColorConfig[0].main : '#eee'}
        onChange={setDebouncedColor}
        prefixed
        placeholder='Type a color'
      />
    </>
  )
}

const BackgroundPatternsPath = {
  '4-point-stars': '/images/svg/4-point-stars.svg',
  blom: '/images/svg/blom.svg',
  'circuit-board': '/images/svg/circuit-board.svg',
  'floating-cogs': '/images/svg/floating-cogs.svg',
  'geometric-pattern': '/images/svg/geometric-pattern.svg',
  glamorous: '/images/svg/glamorous.svg',
  'japannese-patroon': '/images/svg/japannese-patroon.svg',
  jigsaw: '/images/svg/jigsaw.svg',
  plus: '/images/svg/plus.svg',
  'polka-dots': '/images/svg/polka-dots.svg',
  'rounded-plus-connected': '/images/svg/rounded-plus-connected.svg',
  temple: '/images/svg/temple.svg',
  texture: '/images/svg/texture.svg',
  'tic-tac-toe': '/images/svg/tic-tac-toe.svg',
  'tiny-checkers': '/images/svg/tiny-checkers.svg',
  topography: '/images/svg/topography.svg',
  wiggle: '/images/svg/wiggle.svg'
}

const Customizer = ({ breakpoint = 'lg', dir = 'ltr', disableDirection = false }) => {
  // States
  const [isOpen, setIsOpen] = useState(false)
  const [direction, setDirection] = useState(dir)
  const [scale, setScale] = useState(1)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Refs
  const anchorRef = useRef(null)

  // Hooks
  const theme = useTheme()
  const pathName = usePathname()
  const { settings, updateSettings, resetSettings, isSettingsChanged } = useSettings()
  const isSystemDark = useMedia('(prefers-color-scheme: dark)', false)

  // Vars
  let breakpointValue

  switch (breakpoint) {
    case 'xxl':
      breakpointValue = '1920px'
      break
    case 'xl':
      breakpointValue = `${theme.breakpoints.values.xl}px`
      break
    case 'lg':
      breakpointValue = `${theme.breakpoints.values.lg}px`
      break
    case 'md':
      breakpointValue = `${theme.breakpoints.values.md}px`
      break
    case 'sm':
      breakpointValue = `${theme.breakpoints.values.sm}px`
      break
    case 'xs':
      breakpointValue = `${theme.breakpoints.values.xs}px`
      break
    default:
      breakpointValue = breakpoint
  }

  const breakpointReached = useMedia(`(max-width: ${breakpointValue})`, false)
  const isMobileScreen = useMedia('(max-width: 600px)', false)
  const isBelowLgScreen = useMedia('(max-width: 1200px)', false)
  const isColorFromPrimaryConfig = primaryColorConfig.find(item => item.main === settings.primaryColor)
  const ScrollWrapper = isBelowLgScreen ? 'div' : PerfectScrollbar

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  // Update Settings
  const handleChange = (field, value) => {
    updateSettings({ [field]: value })
  }

  const handleMenuClose = event => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return
    }

    setIsMenuOpen(false)
  }

  return (
    !breakpointReached && (
      <div
        className={classnames('customizer bs-full flex flex-col', styles.customizer, {
          [styles.show]: isOpen,
          [styles.smallScreen]: isMobileScreen
        })}
      >
        <div
          className={classnames('customizer-toggler flex items-center justify-center cursor-pointer', styles.toggler)}
          onClick={handleToggle}
        >
          <i className='tabler-settings text-[22px]' />
        </div>
        <div className={classnames('customizer-header flex items-center justify-between', styles.header)}>
          <div className='flex flex-col'>
            <h4 className={styles.customizerTitle}>تغییر تم</h4>
            {/* <p className={styles.customizerSubtitle}>Customize & Preview in Real Time</p> */}
          </div>
          <div className='flex gap-4'>
            <div onClick={resetSettings} className='relative flex cursor-pointer'>
              <i className={classnames('tabler-refresh', styles.textPrimaryColor)} />
              <div className={classnames(styles.dotStyles, { [styles.show]: isSettingsChanged })} />
            </div>
            <i className={classnames('tabler-x cursor-pointer', styles.textPrimaryColor)} onClick={handleToggle} />
          </div>
        </div>
        <ScrollWrapper
          {...(isBelowLgScreen
            ? { className: 'bs-full overflow-y-auto overflow-x-hidden' }
            : { options: { wheelPropagation: false, suppressScrollX: true } })}
        >
          <div className={classnames('customizer-body flex flex-col', styles.customizerBody)}>
            <div className='theming-section flex flex-col gap-6'>
              <Chip
                label='تم'
                size='small'
                color='primary'
                variant='tonal'
                className={classnames('self-start', styles.chip)}
              />
              <div className='flex flex-col gap-2'>
                <p className='font-medium'>رنگ اولیه</p>
                <div className='flex items-center justify-between'>
                  {primaryColorConfig.map(item => (
                    <div
                      key={item.main}
                      className={classnames(styles.primaryColorWrapper, {
                        [styles.active]: settings.primaryColor === item.main
                      })}
                      onClick={() => handleChange('primaryColor', item.main)}
                    >
                      <div className={styles.primaryColor} style={{ backgroundColor: item.main }} />
                    </div>
                  ))}
                  <div
                    ref={anchorRef}
                    className={classnames(styles.primaryColorWrapper, {
                      [styles.active]: !isColorFromPrimaryConfig
                    })}
                    onClick={() => setIsMenuOpen(prev => !prev)}
                  >
                    <div
                      className={classnames(styles.primaryColor, 'flex items-center justify-center')}
                      style={{
                        backgroundColor: !isColorFromPrimaryConfig
                          ? settings.primaryColor
                          : 'var(--mui-palette-action-selected)',
                        color: isColorFromPrimaryConfig
                          ? 'var(--mui-palette-text-primary)'
                          : 'var(--mui-palette-primary-contrastText)'
                      }}
                    >
                      <i className='tabler-color-picker text-xl' />
                    </div>
                  </div>
                  <Popper
                    transition
                    open={isMenuOpen}
                    disablePortal
                    anchorEl={anchorRef.current}
                    placement='bottom-end'
                    className='z-[1]'
                  >
                    {({ TransitionProps }) => (
                      <Fade {...TransitionProps} style={{ transformOrigin: 'right top' }}>
                        <Paper elevation={6} className={styles.colorPopup}>
                          <ClickAwayListener onClickAway={handleMenuClose}>
                            <div>
                              <DebouncedColorPicker
                                settings={settings}
                                isColorFromPrimaryConfig={isColorFromPrimaryConfig}
                                handleChange={handleChange}
                              />
                            </div>
                          </ClickAwayListener>
                        </Paper>
                      </Fade>
                    )}
                  </Popper>
                </div>
              </div>
              <div className='flex flex-col gap-2'>
                <p className='font-medium'>حالت</p>
                <div className='flex items-center justify-between'>
                  <div className='flex flex-col items-start gap-0.5'>
                    <div
                      className={classnames(styles.itemWrapper, styles.modeWrapper, {
                        [styles.active]: settings.mode === 'light'
                      })}
                      onClick={() => handleChange('mode', 'light')}
                    >
                      <i className='tabler-sun text-[30px]' />
                    </div>
                    <p className={styles.itemLabel} onClick={() => handleChange('mode', 'light')}>
                      روشن
                    </p>
                  </div>
                  <div className='flex flex-col items-start gap-0.5'>
                    <div
                      className={classnames(styles.itemWrapper, styles.modeWrapper, {
                        [styles.active]: settings.mode === 'dark'
                      })}
                      onClick={() => handleChange('mode', 'dark')}
                    >
                      <i className='tabler-moon-stars text-[30px]' />
                    </div>
                    <p className={styles.itemLabel} onClick={() => handleChange('mode', 'dark')}>
                      تاریک
                    </p>
                  </div>
                  <div className='flex flex-col items-start gap-0.5'>
                    <div
                      className={classnames(styles.itemWrapper, styles.modeWrapper, {
                        [styles.active]: settings.mode === 'system'
                      })}
                      onClick={() => handleChange('mode', 'system')}
                    >
                      <i className='tabler-device-laptop text-[30px]' />
                    </div>
                    <p className={styles.itemLabel} onClick={() => handleChange('mode', 'system')}>
                      سیستم
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-2'>
              <p className='font-medium'>پس زمینه</p>
              <div className='flex items-center justify-between'>
                <div className='flex flex-row items-start gap-4 overflow-x-auto'>
                  {Object.entries(BackgroundPatternsPath).map((item, index) => {
                    const [key, value] = item

                    return (
                      <div
                        key={index}
                        className={classnames(styles.itemWrapper, styles.modeWrapper, {
                          [styles.active]: settings.backgroundPattern === key
                        })}
                        onClick={() => handleChange('backgroundPattern', { pattern: key, scale: scale })}
                      >
                        <LazySVG src={value} key={index} />
                      </div>
                    )
                  })}
                </div>
              </div>
              <Slider
                value={scale}
                onChange={(event, newValue) => {
                  handleChange('backgroundPattern', { pattern: settings.backgroundPattern.pattern, scale: newValue })
                  setScale(newValue)
                }}
                step={0.1}
                marks
                min={0.2}
                max={15}
                valueLabelDisplay='auto'
                defaultValue={1}
              />
            </div>
            <hr className={styles.hr} />
            <div className='layout-section flex flex-col gap-6'>
              <Chip
                label='قالب'
                variant='tonal'
                size='small'
                color='primary'
                className={classnames('self-start', styles.chip)}
              />
              <div className='flex flex-col gap-2'>
                <p className='font-medium'>قالب</p>
                <div className='flex items-center justify-start gap-4'>
                  <div className='flex flex-col items-start gap-0.5'>
                    <div
                      className={classnames(styles.itemWrapper, { [styles.active]: settings.layout === 'vertical' })}
                      onClick={() => handleChange('layout', 'vertical')}
                    >
                      <LayoutVertical />
                    </div>
                    <p className={styles.itemLabel} onClick={() => handleChange('layout', 'vertical')}>
                      افقی
                    </p>
                  </div>
                  <div className='flex flex-col items-start gap-0.5'>
                    <div
                      className={classnames(styles.itemWrapper, { [styles.active]: settings.layout === 'horizontal' })}
                      onClick={() => handleChange('layout', 'horizontal')}
                    >
                      <LayoutHorizontal />
                    </div>
                    <p className={styles.itemLabel} onClick={() => handleChange('layout', 'horizontal')}>
                      عمودی
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollWrapper>
      </div>
    )
  )
}

export default Customizer
