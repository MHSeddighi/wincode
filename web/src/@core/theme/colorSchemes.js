import { themeFromSourceColor, argbFromHex, hexFromArgb } from '@material/material-color-utilities'
import { darken, lighten } from '@mui/material'

export const colorSchemes = (skin, sourceColor = '#7367F0') => {
  const tokens = generateMaterial3Theme(sourceColor)

  return {
    light: {
      palette: {
        primary: {
          main: tokens.light.primary,
          light: tokens.light.primaryContainer,
          dark: tokens.light.onPrimaryContainer,
          contrastText: tokens.light.onPrimary,
          lighterOpacity: lighten(tokens.light.primaryContainer, 0.08),
          lightOpacity: lighten(tokens.light.primaryContainer, 0.16),
          mainOpacity: lighten(tokens.light.primaryContainer, 0.24),
          darkOpacity: darken(tokens.light.primaryContainer, 0.32),
          darkerOpacity: darken(tokens.light.primaryContainer, 0.38)
        },
        secondary: {
          main: tokens.light.secondary,
          light: tokens.light.secondaryContainer,
          dark: tokens.light.onSecondaryContainer,
          contrastText: tokens.light.onSecondary,
          lighterOpacity: lighten(tokens.light.secondaryContainer, 0.08),
          lightOpacity: lighten(tokens.light.secondaryContainer, 0.16),
          mainOpacity: lighten(tokens.light.secondaryContainer, 0.24),
          darkOpacity: darken(tokens.light.secondaryContainer, 0.32),
          darkerOpacity: darken(tokens.light.secondaryContainer, 0.38)
        },
        tertiary: {
          main: tokens.light.tertiary,
          light: tokens.light.tertiaryContainer,
          dark: tokens.light.onTertiaryContainer,
          contrastText: tokens.light.onTertiary,
          lighterOpacity: lighten(tokens.light.tertiaryContainer, 0.08),
          lightOpacity: lighten(tokens.light.tertiaryContainer, 0.16),
          mainOpacity: lighten(tokens.light.tertiaryContainer, 0.24),
          darkOpacity: darken(tokens.light.tertiaryContainer, 0.32),
          darkerOpacity: darken(tokens.light.tertiaryContainer, 0.38)
        },
        error: {
          main: tokens.light.error,
          light: tokens.light.errorContainer,
          dark: tokens.light.onErrorContainer,
          contrastText: tokens.light.onError,
          lighterOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.38)'
        },
        warning: {
          main: tokens.light.error,
          light: tokens.light.errorContainer,
          dark: tokens.light.onError,
          contrastText: tokens.light.onErrorContainer,
          lighterOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.38)'
        },
        info: {
          main: '#00BAD1',
          light: '#33C8DA',
          dark: '#00A7BC',
          contrastText: '#FFF',
          lighterOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.38)'
        },
        success: {
          main: '#28C76F',
          light: '#53D28C',
          dark: '#24B364',
          contrastText: '#FFF',
          lighterOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.38)'
        },
        text: {
          primary: tokens.light.onSurface,
          secondary: tokens.light.onSurfaceVariant,
          disabled: tokens.inverseSurface,
          primaryChannel: argbFromHex(tokens.light.onSurface),
          secondaryChannel: argbFromHex(tokens.light.onSurfaceVariant)
        },
        divider: tokens.light.outline,
        dividerVariant: tokens.light.outlineVariant,
        background: {
          default: tokens.light.background,
          paper: tokens.light.surface,
          surfaceVariant: tokens.light.surfaceVariant,
          surfaceContainerLowest: darken(tokens.light.surface, 0.01),
          surfaceContainerLow: darken(tokens.light.surface, 0.05),
          surfaceContainer: darken(tokens.light.surface, 0.08),
          surfaceContainerHigh: darken(tokens.light.surface, 0.12),
          surfaceContainerHighest: darken(tokens.light.surface, 0.3),
          paperChannel: argbFromHex(tokens.light.surface)
        },
        action: {
          active: `rgb(var(--mui-mainColorChannels-light) / 0.6)`,
          hover: `rgb(var(--mui-mainColorChannels-light) / 0.06)`,
          selected: `rgb(var(--mui-mainColorChannels-light) / 0.08)`,
          disabled: `rgb(var(--mui-mainColorChannels-light) / 0.3)`,
          disabledBackground: `rgb(var(--mui-mainColorChannels-light) / 0.16)`,
          focus: `rgb(var(--mui-mainColorChannels-light) / 0.1)`,
          focusOpacity: 0.1,
          activeChannel: 'var(--mui-mainColorChannels-light)',
          selectedChannel: 'var(--mui-mainColorChannels-light)'
        },
        Alert: {
          errorColor: 'var(--mui-palette-error-main)',
          warningColor: 'var(--mui-palette-warning-main)',
          infoColor: 'var(--mui-palette-info-main)',
          successColor: 'var(--mui-palette-success-main)',
          errorStandardBg: 'var(--mui-palette-error-lightOpacity)',
          warningStandardBg: 'var(--mui-palette-warning-lightOpacity)',
          infoStandardBg: 'var(--mui-palette-info-lightOpacity)',
          successStandardBg: 'var(--mui-palette-success-lightOpacity)',
          errorFilledColor: 'var(--mui-palette-error-contrastText)',
          warningFilledColor: 'var(--mui-palette-warning-contrastText)',
          infoFilledColor: 'var(--mui-palette-info-contrastText)',
          successFilledColor: 'var(--mui-palette-success-contrastText)',
          errorFilledBg: 'var(--mui-palette-error-main)',
          warningFilledBg: 'var(--mui-palette-warning-main)',
          infoFilledBg: 'var(--mui-palette-info-main)',
          successFilledBg: 'var(--mui-palette-success-main)'
        },
        Avatar: {
          defaultBg: '#EEEDF0'
        },
        Chip: {
          defaultBorder: 'var(--mui-palette-divider)'
        },
        FilledInput: {
          bg: 'var(--mui-palette-action-hover)',
          hoverBg: 'var(--mui-palette-action-selected)',
          disabledBg: 'var(--mui-palette-action-hover)'
        },
        SnackbarContent: {
          bg: '#2F2B3D',
          color: 'var(--mui-palette-background-paper)'
        },
        Switch: {
          defaultColor: 'var(--mui-palette-common-white)',
          defaultDisabledColor: 'var(--mui-palette-common-white)',
          primaryDisabledColor: 'var(--mui-palette-common-white)',
          secondaryDisabledColor: 'var(--mui-palette-common-white)',
          errorDisabledColor: 'var(--mui-palette-common-white)',
          warningDisabledColor: 'var(--mui-palette-common-white)',
          infoDisabledColor: 'var(--mui-palette-common-white)',
          successDisabledColor: 'var(--mui-palette-common-white)'
        },
        Tooltip: {
          bg: '#2F2B3D'
        },
        TableCell: {
          border: 'var(--mui-palette-divider)'
        },
        customColors: {
          bodyBg: '#F8F7FA',
          chatBg: '#F3F2F5',
          greyLightBg: '#FAFAFA',
          inputBorder: `rgb(var(--mui-mainColorChannels-light) / 0.22)`,
          tableHeaderBg: '#FFFFFF',
          tooltipText: '#FFFFFF',
          trackBg: '#F1F0F2'
        }
      }
    },
    dark: {
      palette: {
        primary: {
          main: tokens.dark.primary,
          light: tokens.dark.primaryContainer,
          dark: tokens.dark.onPrimaryContainer,
          contrastText: tokens.dark.onPrimary,
          lighterOpacity: darken(tokens.dark.primaryContainer, 0.08),
          lightOpacity: darken(tokens.dark.primaryContainer, 0.16),
          mainOpacity: darken(tokens.dark.primaryContainer, 0.24),
          darkOpacity: lighten(tokens.dark.primaryContainer, 0.32),
          darkerOpacity: lighten(tokens.dark.primaryContainer, 0.38)
        },
        secondary: {
          main: tokens.dark.secondary,
          light: tokens.dark.secondaryContainer,
          dark: tokens.dark.onSecondaryContainer,
          contrastText: tokens.dark.onSecondary,
          lighterOpacity: darken(tokens.dark.secondaryContainer, 0.08),
          lightOpacity: darken(tokens.dark.secondaryContainer, 0.16),
          mainOpacity: darken(tokens.dark.secondaryContainer, 0.28),
          darkOpacity: lighten(tokens.dark.secondaryContainer, 0.32),
          darkerOpacity: lighten(tokens.dark.secondaryContainer, 0.38)
        },
        tertiary: {
          main: tokens.dark.tertiary,
          light: tokens.dark.tertiaryContainer,
          dark: tokens.dark.onTertiaryContainer,
          contrastText: tokens.dark.onTertiary,
          lighterOpacity: darken(tokens.dark.tertiaryContainer, 0.08),
          lightOpacity: darken(tokens.dark.tertiaryContainer, 0.16),
          mainOpacity: darken(tokens.dark.tertiaryContainer, 0.24),
          darkOpacity: lighten(tokens.dark.tertiaryContainer, 0.32),
          darkerOpacity: lighten(tokens.dark.tertiaryContainer, 0.38)
        },
        error: {
          main: tokens.dark.error,
          light: tokens.dark.errorContainer,
          dark: tokens.dark.onError,
          contrastText: tokens.dark.onErrorContainer,
          lighterOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-error-mainChannel) / 0.38)'
        },
        warning: {
          main: '#FF9F43',
          light: '#FFB269',
          dark: '#E68F3C',
          contrastText: '#FFF',
          lighterOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-warning-mainChannel) / 0.38)'
        },
        info: {
          main: '#00BAD1',
          light: '#33C8DA',
          dark: '#00A7BC',
          contrastText: '#FFF',
          lighterOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-info-mainChannel) / 0.38)'
        },
        success: {
          main: '#28C76F',
          light: '#53D28C',
          dark: '#24B364',
          contrastText: '#FFF',
          lighterOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.08)',
          lightOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.16)',
          mainOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.24)',
          darkOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.32)',
          darkerOpacity: 'rgb(var(--mui-palette-success-mainChannel) / 0.38)'
        },
        text: {
          primary: tokens.dark.onSurface,
          secondary: tokens.dark.onSurfaceVariant,
          disabled: tokens.inverseSurface,
          primaryChannel: argbFromHex(tokens.dark.onSurface),
          secondaryChannel: argbFromHex(tokens.dark.onSurfaceVariant)
        },
        divider: tokens.dark.outline,
        dividerVariant: tokens.dark.outlineVariant,
        background: {
          default: tokens.dark.background,
          paper: tokens.dark.surface,
          surfaceVariant: tokens.dark.surfaceVariant,
          surfaceContainerLowest: lighten(tokens.dark.surface, 0.01),
          surfaceContainerLow: lighten(tokens.dark.surface, 0.05),
          surfaceContainer: lighten(tokens.dark.surface, 0.08),
          surfaceContainerHigh: lighten(tokens.dark.surface, 0.12),
          surfaceContainerHighest: lighten(tokens.dark.surface, 0.16),
          paperChannel: argbFromHex(tokens.dark.surface)
        },
        action: {
          active: `rgb(var(--mui-mainColorChannels-dark) / 0.6)`,
          hover: `rgb(var(--mui-mainColorChannels-dark) / 0.06)`,
          selected: `rgb(var(--mui-mainColorChannels-dark) / 0.08)`,
          disabled: `rgb(var(--mui-mainColorChannels-dark) / 0.3)`,
          disabledBackground: `rgb(var(--mui-mainColorChannels-dark) / 0.16)`,
          focus: `rgb(var(--mui-mainColorChannels-dark) / 0.1)`,
          focusOpacity: 0.1,
          activeChannel: 'var(--mui-mainColorChannels-dark)',
          selectedChannel: 'var(--mui-mainColorChannels-dark)'
        },
        Alert: {
          errorColor: 'var(--mui-palette-error-main)',
          warningColor: 'var(--mui-palette-warning-main)',
          infoColor: 'var(--mui-palette-info-main)',
          successColor: 'var(--mui-palette-success-main)',
          errorStandardBg: 'var(--mui-palette-error-lightOpacity)',
          warningStandardBg: 'var(--mui-palette-warning-lightOpacity)',
          infoStandardBg: 'var(--mui-palette-info-lightOpacity)',
          successStandardBg: 'var(--mui-palette-success-lightOpacity)',
          errorFilledColor: 'var(--mui-palette-error-contrastText)',
          warningFilledColor: 'var(--mui-palette-warning-contrastText)',
          infoFilledColor: 'var(--mui-palette-info-contrastText)',
          successFilledColor: 'var(--mui-palette-success-contrastText)',
          errorFilledBg: 'var(--mui-palette-error-main)',
          warningFilledBg: 'var(--mui-palette-warning-main)',
          infoFilledBg: 'var(--mui-palette-info-main)',
          successFilledBg: 'var(--mui-palette-success-main)'
        },
        Avatar: {
          defaultBg: '#373B50'
        },
        Chip: {
          defaultBorder: 'var(--mui-palette-divider)'
        },
        FilledInput: {
          bg: 'var(--mui-palette-action-hover)',
          hoverBg: 'var(--mui-palette-action-selected)',
          disabledBg: `var(--mui-palette-action-hover)`
        },
        SnackbarContent: {
          bg: '#F7F4FF',
          color: 'var(--mui-palette-background-paper)'
        },
        Switch: {
          defaultColor: 'var(--mui-palette-common-white)',
          defaultDisabledColor: 'var(--mui-palette-common-white)',
          primaryDisabledColor: 'var(--mui-palette-common-white)',
          secondaryDisabledColor: 'var(--mui-palette-common-white)',
          errorDisabledColor: 'var(--mui-palette-common-white)',
          warningDisabledColor: 'var(--mui-palette-common-white)',
          infoDisabledColor: 'var(--mui-palette-common-white)',
          successDisabledColor: 'var(--mui-palette-common-white)'
        },
        Tooltip: {
          bg: '#F7F4FF'
        },
        TableCell: {
          border: 'var(--mui-palette-divider)'
        },
        customColors: {
          bodyBg: '#25293C',
          chatBg: '#202534',
          greyLightBg: '#353A52',
          inputBorder: `rgb(var(--mui-mainColorChannels-dark) / 0.22)`,
          tableHeaderBg: '#2F3349',
          tooltipText: '#2F3349',
          trackBg: '#3A3F57'
        }
      }
    }
  }
}

function generateMaterial3Theme(sourceColor) {
  // Generate a Material 3 theme from the source color
  const theme = themeFromSourceColor(argbFromHex(sourceColor))

  // Extract light and dark schemes
  const lightTheme = theme.schemes.light
  const darkTheme = theme.schemes.dark

  // Convert ARGB to HEX for use in MUI themes
  const convertSchemeToHex = scheme => ({
    background: hexFromArgb(scheme.background),
    error: hexFromArgb(scheme.error),
    errorContainer: hexFromArgb(scheme.errorContainer),
    inversePrimary: hexFromArgb(scheme.inversePrimary),
    inverseOnSurface: hexFromArgb(scheme.inverseOnSurface),
    inverseSurface: hexFromArgb(scheme.inverseSurface),
    onSurface: hexFromArgb(scheme.onSurface),
    onSurfaceVariant: hexFromArgb(scheme.onSurfaceVariant),
    surface: hexFromArgb(scheme.surface),
    surfaceVariant: hexFromArgb(scheme.surfaceVariant),
    onBackground: hexFromArgb(scheme.onBackground),
    onError: hexFromArgb(scheme.onError),
    onErrorContainer: hexFromArgb(scheme.onErrorContainer),
    onPrimary: hexFromArgb(scheme.onPrimary),
    onPrimaryContainer: hexFromArgb(scheme.onPrimaryContainer),
    onSecondary: hexFromArgb(scheme.onSecondary),
    onSecondaryContainer: hexFromArgb(scheme.onSecondaryContainer),
    onTertiary: hexFromArgb(scheme.onTertiary),
    onTertiaryContainer: hexFromArgb(scheme.onTertiaryContainer),
    outline: hexFromArgb(scheme.outline),
    outlineVariant: hexFromArgb(scheme.outlineVariant),
    primary: hexFromArgb(scheme.primary),
    primaryContainer: hexFromArgb(scheme.primaryContainer),
    scrim: hexFromArgb(scheme.scrim),
    secondary: hexFromArgb(scheme.secondary),
    secondaryContainer: hexFromArgb(scheme.secondaryContainer),
    shadow: hexFromArgb(scheme.shadow),
    tertiary: hexFromArgb(scheme.tertiary),
    tertiaryContainer: hexFromArgb(scheme.tertiaryContainer)
  })

  return {
    light: convertSchemeToHex(lightTheme),
    dark: convertSchemeToHex(darkTheme)
  }
}
