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
      <svg xmlns='http://www.w3.org/2000/svg' viewBox="5.4482 4.5133 494.5518 491.444" width={size || 36} style={style}>
        <path
          opacity={1}
          fillRule='evenodd'
          clipRule='evenodd'
          fill={theme.palette.primary.main}
          d="M 2370 4960 C 1876 4926 1401 4748 1008 4449 C 896 4363 695 4166 601 4050 C 94 3421 -70 2609 150 1828 C 335 1171 823 595 1455 289 C 1520 257 1679.266 184.636 1681.266 186.636 C 1683.395 187.507 1576.254 263.306 1541.701 324.859 C 1367.004 636.065 1372 897 1544 1155 C 1655 1321 1867 1510 2100 1650 C 2229 1728 2390 1804 2402 1792 C 2406 1788 2409 1645 2408 1476 L 2405 1169 L 2285 1121 C 2012 1013 1846 907 1744 777 C 1648 654 1610 560 1610 438 C 1610 352 1661.765 226.611 1655 204 C 1651.111 191 1788.615 141 1945 110 C 2306.873 38.266 2763 20 3146 119 C 3570 228 3971 459 4290 779 C 4590 1080 4782 1408 4905 1830 C 4976 2074 5000 2242 5000 2490 C 5000 2845 4936 3158 4798 3480 C 4560 4037 4113 4490 3555 4743 C 3193 4907 2758 4986 2370 4960 Z M 3398 3934 L 3395 3538 L 3270 3485 C 2837 3301 2735 3260 2726 3263 C 2718 3266 2715 3373 2716 3611 C 2717 3800 2718 3970 2719 3988 C 2720 4021 2722 4022 2888 4102 C 3204 4255 3365 4329 3383 4329 C 3399 4330 3400 4307 3398 3934 Z M 2410 3494 L 2410 3119 L 2379 3102 C 2198 3004 1741 2707 1590 2590 C 1273 2344 1060 2053 983 1762 C 961 1680 957 1643 957 1520 C 956 1416 961 1356 973 1307 C 993 1225 993 1230 977 1230 C 960 1230 872 1389 832 1490 C 727 1756 684 1994 710 2165 C 735 2331 832 2576 930 2720 C 1077 2937 1427 3266 1730 3473 C 1961 3631 2385 3884 2402 3874 C 2406 3871 2410 3700 2410 3494 Z M 3400 2816 C 3400 2529 3397 2440 3388 2433 C 3381 2428 3341 2416 3300 2406 C 3204 2382 2998 2314 2846 2256 C 2780 2231 2723 2213 2718 2216 C 2708 2223 2716 2910 2727 2921 C 2731 2925 2857 2978 3005 3038 C 3377 3190 3373 3189 3388 3189 C 3397 3190 3400 3109 3400 2816 Z M 2410 2441 L 2410 2093 L 2328 2050 C 2120 1943 1936 1820 1759 1672 C 1471 1430 1337 1199 1324 920 C 1319 831 1315.857 785.256 1337.857 700.256 C 1350.857 645.256 1365 611 1361 607 C 1351 597 1252 726 1206 811 C 1186 848 1151 920 1129 971 C 1004 1263 1012 1488 1154 1757 C 1296 2023 1521 2239 1954 2524 C 2145 2649 2376 2788 2398 2789 C 2407 2790 2410 2714 2410 2441 Z M 3400 1777 C 3400 1516 3397 1421 3388 1412 C 3381 1405 3359 1400 3339 1400 C 3288 1400 3086 1359 2898 1310 C 2812 1288 2737 1270 2732 1270 C 2719 1270 2709 1597 2718 1774 L 2725 1922 L 2835 1961 C 2998 2020 3352 2129 3378 2130 L 3400 2130 L 3400 1777 Z" transform="matrix(0.10000000149011612, 0, 0, -0.10000000149011612, 0, 500.99999999999994)"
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
