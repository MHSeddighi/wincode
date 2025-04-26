'use client'

import { useRouter } from 'next/navigation'

import Grid from '@mui/material/Grid'

import { Divider } from '@mui/material'

import LastDocument from './LastDocument'
import PrefixFiltersCard from '@views/apps/prefix/list/PrefixCard'
import { createParams } from '@/utils/request'

const HomeWidgets = () => {
  const router = useRouter()

  const handleFiltersChange = filters => {
    const params = createParams(
      {
        pageIndex: 0,
        pageSize: 10
      },
      [],
      {
        is_active: true,
        history: false,
        document__status: 'confirmed',
        ...filters
      }
    )

    const search = new URLSearchParams(params)

    window.location = `/prefixes?${search.toString()}`
  }

  return (
    <Grid container spacing={6} justifyContent={'space-between'}>
      <Grid item xs={12} md={12} lg={4}>
        <LastDocument />
      </Grid>
      <Grid item xs={12} md={12} lg={8}>
        <PrefixFiltersCard open={true} title='جستجوی پیش شماره' filters={{}} onFiltersChange={handleFiltersChange} />
      </Grid>
    </Grid>
  )
}

export default HomeWidgets
