'use client'

import React from 'react'

import MuiChip from '@mui/material/Chip'
import { styled } from '@mui/material'

const Chip = styled(MuiChip)(({ round }) => {
  return {
    '&': {
      ...(round === 'true' && {
        borderRadius: 16
      })
    }
  }
})

const CustomChip = props => <Chip {...props} />

export default CustomChip
