/*
 * We recommend using the merged theme if you want to override our core theme.
 * This means you can use our core theme and override it with your own customizations.
 * Write your overrides in the userTheme object in this file.
 * The userTheme object is merged with the coreTheme object within this file.
 * Export this file and import it in the `@components/theme/index.tsx` file to use the merged theme.
 */

import { deepmerge } from '@mui/utils'
import { darken, lighten } from '@mui/material/styles'

import coreTheme from '@core/theme'

const mergedTheme = (settings, mode, direction) => {
  // Vars
  const userTheme = {
    // colorSchemes: {
    //   light: {
    //     palette: {
    //       primary: {
    //         main: settings.primaryColor,
    //         light: lighten(settings.primaryColor, 0.2),
    //         dark: darken(settings.primaryColor, 0.1)
    //       }
    //     }
    //   },
    //   dark: {
    //     palette: {
    //       primary: {
    //         main: settings.primaryColor,
    //         light: lighten(settings.primaryColor, 0.2),
    //         dark: darken(settings.primaryColor, 0.1)
    //       }
    //     }
    //   }
    // },
    typography: {
      fontFamily: 'Iran Sans'
    }
  }

  return deepmerge(coreTheme(settings, mode, direction), userTheme)
}

export default mergedTheme
