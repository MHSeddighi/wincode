'use client'

import { useState } from 'react'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'

import { Autocomplete, Collapse, IconButton } from '@mui/material'

import classNames from 'classnames'

import AsyncAutocomplete from '@/components/AsyncAutocomplete'

import CustomTextField from '@core/components/mui/TextField'

const InternationalPrefixCard = ({ filters, onFiltersChange, title, open }) => {
  const [collapse, setCollapse] = useState(open || false)

  return (
    <Card>
      <CardHeader
        title={title}
        action={
          <IconButton size='small' aria-label='collapse' onClick={() => setCollapse(!collapse)}>
            <i className={classNames(collapse ? 'tabler-chevron-left' : 'tabler-chevron-down', 'text-xl')} />
          </IconButton>
        }
      />
      <Collapse in={collapse}>
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                value={filters.range_min || ''}
                type='number'
                fullWidth
                label='کمینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_min: e.target.value })}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                value={filters.range_max || ''}
                type='number'
                fullWidth
                label='بیشینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_max: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='operator'
                value={filters.operator}
                onChange={(e, value) => onFiltersChange({ ...filters, operator: value })}
                InputProps={{ label: 'بهره بردار', placeholder: 'نام بهره بردار' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='type'
                value={filters.type}
                onChange={(e, value) => onFiltersChange({ ...filters, type: value })}
                InputProps={{ label: 'مجموعه ', placeholder: 'مجموعه' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='sub_type'
                value={filters.sub_type}
                onChange={(e, value) => onFiltersChange({ ...filters, sub_type: value })}
                InputProps={{ label: 'زیر مجموعه', placeholder: 'نام زیر مجموعه' }}
              />
            </Grid>



            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='area_code'
                value={filters.area_code}
                onChange={(e, value) => onFiltersChange({ ...filters, area_code: value })}
                InputProps={{ label: 'کد منطقه', placeholder: 'کد' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='code'
                value={filters.code}
                onChange={(e, value) => onFiltersChange({ ...filters, code: value })}
                InputProps={{ label: 'کد', placeholder: 'پیش شماره' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='country'
                value={filters.country}
                onChange={(e, value) => onFiltersChange({ ...filters, country: value })}
                InputProps={{ label: 'کشور', placeholder: 'کشور' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='doc_no'
                value={filters.doc_no}
                onChange={(e, value) => onFiltersChange({ ...filters, doc_no: value })}
                InputProps={{ label: 'سند', placeholder: 'سند' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='update'
                value={filters.update}
                onChange={(e, value) => onFiltersChange({ ...filters, update: value })}
                InputProps={{ label: 'بروزرسانی', placeholder: 'بروزرسانی' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='ref_no'
                value={filters.ref_no}
                onChange={(e, value) => onFiltersChange({ ...filters, ref_no: value })}
                InputProps={{ label: 'مرجع', placeholder: 'مرجع' }}
              />
            </Grid>



            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='location'
                value={filters.location}
                onChange={(e, value) => onFiltersChange({ ...filters, location: value })}
                InputProps={{ label: 'مکان', placeholder: 'مکان' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='comment'
                value={filters.comment}
                onChange={(e, value) => onFiltersChange({ ...filters, comment: value })}
                InputProps={{ label: 'توضیحات', placeholder: 'توضیحات' }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Collapse>
    </Card>
  )
}

export default InternationalPrefixCard
