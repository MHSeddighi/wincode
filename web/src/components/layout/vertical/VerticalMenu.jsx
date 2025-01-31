'use client'

import { useTheme } from '@mui/material/styles'

import PerfectScrollbar from 'react-perfect-scrollbar'

import { Menu, MenuItem, SubMenu } from '@menu/vertical-menu'

import { useSettings } from '@core/hooks/useSettings'
import useVerticalNav from '@menu/hooks/useVerticalNav'

import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import { useProfile } from '@/hooks/auth'

const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ scrollMenu }) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const { isCollapsed, isHovered, isBreakpointReached } = verticalNavOptions
  const { settings } = useSettings()
  const { can } = useProfile()

  // Vars
  const { transitionDuration } = verticalNavOptions
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
          className: 'bs-full overflow-y-auto overflow-x-hidden',
          onScroll: container => scrollMenu(container, false)
        }
        : {
          options: { wheelPropagation: false, suppressScrollX: true },
          onScrollY: container => scrollMenu(container, true)
        })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}
      <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme, settings)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        <MenuItem href='/home' icon={<i className='tabler-home' />} activeIcon={<i className='tabler-home-filled' />}>
          خانه
        </MenuItem>
        <SubMenu
          label='پیش شماره ها'
          icon={<i className='tabler-number-123' />}

        // activeIcon={<i className='tabler-phone-filled' />}
        >
          <MenuItem href='/prefixes'>
            {/* icon={<i className='tabler-rubber-stamp' />} */}
            معتبر
          </MenuItem>
          <MenuItem href='/prefixes/drafts'>
            {/* icon={<i className='tabler-notes-off' />} */}
            فاقد سند
          </MenuItem>
        </SubMenu>
        <MenuItem
          href='/documents'
          icon={<i className='tabler-article' />}
          activeIcon={<i className='tabler-article-filled' />}
        >
          اسناد
        </MenuItem>
        <MenuItem
          href='/international'
          icon={<i className='tabler-world' />}
          activeIcon={<i className='tabler-world-search' />}
        >
          بین الملل
        </MenuItem>
        {can('change', 'setting') && (
          <SubMenu label='تنظیمات' icon={<i className='tabler-settings' />}>
            <MenuItem href='/restore' icon={<i className='tabler-restore' />}>
              بازنشانی اطلاعات
            </MenuItem>
            <MenuItem href='/restore/international' icon={<i className='tabler-restore' />}>
              بازنشانی بین الملل
            </MenuItem>
          </SubMenu>
        )}
      </Menu>
      {/* <Menu
          popoutMenuOffset={{ mainAxis: 23 }}
          menuItemStyles={menuItemStyles(verticalNavOptions, theme, settings)}
          renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
          renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
          menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
        >
          <GenerateVerticalMenu menuData={menuData(dictionary, params)} />
        </Menu> */}
    </ScrollWrapper>
  )
}

export default VerticalMenu
