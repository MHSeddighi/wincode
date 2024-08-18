'use client'

import Grid from '@mui/material/Grid'

import { Typography } from '@mui/material'

import LastDocument from './LastDocument'

const HomeWidgets = () => {
  return (
    <Grid container spacing={6}>
      <Grid item xs={12} md={12} lg={12}>
        <LastDocument />
      </Grid>
    </Grid>
  )
}

export default HomeWidgets
