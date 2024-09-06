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

const PrefixFiltersCard = ({ filters, onFiltersChange, title, open }) => {
  const [collapse, setCollapse] = useState(open || false)

  return (
    <Card>
      <CardHeader
        title={title}
        action={
          <IconButton size='small' aria-label='collapse' onClick={() => setCollapse(!collapse)}>
            <i className={classNames(collapse ? 'tabler-chevron-down' : 'tabler-chevron-up', 'text-xl')} />
          </IconButton>
        }
      />
      <Collapse in={collapse}>
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                value={filters.document__number}
                onChange={(e, value) => onFiltersChange({ ...filters, document__number: value })}
                renderInput={params => <CustomTextField {...params} label='سند' placeholder='شماره سند' />}
              />
            </Grid>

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

            <Grid item xs={12} sm={12}>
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
                field='region'
                value={filters.region}
                onChange={(e, value) => onFiltersChange({ ...filters, region: value })}
                InputProps={{ label: 'کد استان', placeholder: 'کد' }}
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
                field='state'
                value={filters.state}
                onChange={(e, value) => onFiltersChange({ ...filters, state: value })}
                InputProps={{ label: 'استان', placeholder: 'نام استان' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='city'
                value={filters.city}
                onChange={(e, value) => onFiltersChange({ ...filters, city: value })}
                InputProps={{ label: 'شهرستان', placeholder: 'نام شهرستان' }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                value={filters.scpc}
                onChange={(e, value) => onFiltersChange({ ...filters, scpc: value })}
                renderInput={params => <CustomTextField {...params} label='SC/PC' placeholder='SC/PC' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='prefixes'
                field='center_name'
                value={filters.center_name}
                onChange={(e, value) => onFiltersChange({ ...filters, center_name: value })}
                InputProps={{ label: 'مرکز', placeholder: 'نام مرکز' }}
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <AsyncAutocomplete
                entity='prefixes'
                field='center_type'
                value={filters.center_type}
                onChange={(e, value) => onFiltersChange({ ...filters, center_type: value })}
                InputProps={{ label: 'نوع مرکز', placeholder: 'نوع مرکز' }}
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <Autocomplete
                multiple
                limitTags={4}
                options={[]}
                freeSolo
                value={filters.full_code}
                onChange={(e, value) => onFiltersChange({ ...filters, full_code: value })}
                renderInput={params => (
                  <CustomTextField {...params} label='کد + پیش شماره' placeholder='کد + پیش شماره' />
                )}
              />
            </Grid>

            {/* <Grid item xs={12} sm={12}>
              <CustomTextField
                value={filters.description || ''}
                multiline
                fullWidth
                label='توضیحات'
                onChange={e => onFiltersChange({ ...filters, description: e.target.value })}
              />
            </Grid> */}
          </Grid>
        </CardContent>
      </Collapse>
    </Card>
  )
}

export default PrefixFiltersCard
