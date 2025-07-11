'use client'

import { useState } from 'react'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'

import { Autocomplete, Collapse, IconButton, Box, Typography } from '@mui/material'

import classNames from 'classnames'

import AsyncAutocomplete from '@/components/AsyncAutocomplete'

import CustomTextField from '@core/components/mui/TextField'
import HistoryAutocomplete from '@/components/HistoryAutocomplete'

const InternationalPrefixCard = ({ filters, onFiltersChange, title, open }) => {
  const [collapse, setCollapse] = useState(open || false)

  return (
    <Card
      className='rounded-4xl'
      sx={{
        boxShadow: 'none',
        background: 'none',
        background: 'radial-gradient(circle, var(--mui-palette-background-paper) 60%, transparent 100%)',
        border: '1px solid var(--mui-palette-background-surfaceContainerHighest)'
      }}
    >
      <CardHeader
        title={
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography sx={{ fontSize: 18, fontWeight: '600', marginRight: 2 }}>
              {title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', marginRight: 2 }}>
              <Typography sx={{ marginRight: 1, fontSize: '0.875rem', fontWeight: '500', color: 'var(--mui-palette-text-secondary)' }}>
                سطح
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid var(--mui-palette-divider)', borderRadius: '4px', padding: '0px 4px' }}>
                <IconButton
                  size="small"
                  onClick={() => {
                    const currentNumericValue = Number(filters.level) || 0
                    const newValue = Math.max(0, currentNumericValue - 1)
                    onFiltersChange({ ...filters, level: newValue || undefined })
                  }}
                  disabled={(Number(filters.level) || 0) <= 0}
                >
                  <i className="tabler-minus" style={{ fontSize: '1rem' }} />
                </IconButton>
                <Typography sx={{ marginX: 1, fontSize: '0.875rem', minWidth: '20px', textAlign: 'center' }}>
                  {filters.level === '' || filters.level === undefined ? '0' : filters.level}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => {
                    const currentNumericValue = Number(filters.level) || 0
                    const newValue = Math.min(14, currentNumericValue + 1)
                    onFiltersChange({ ...filters, level: newValue })
                  }}
                  disabled={(Number(filters.level) || 0) >= 14}
                >
                  <i className="tabler-plus" style={{ fontSize: '1rem' }} />
                </IconButton>
              </Box>
            </Box>
          </Box>
        }
        titleTypographyProps={{ component: 'div' }}
        action={
          <IconButton size='small' aria-label='collapse' onClick={() => setCollapse(!collapse)}>
            <i className={classNames(collapse ? 'tabler-chevron-left' : 'tabler-chevron-down', 'text-xl')} />
          </IconButton>
        }
      />
      <Collapse in={collapse}>
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} sm={6}>
              <HistoryAutocomplete
                hkey='full_code_history_int'
                value={filters.full_code || []}
                onChange={(e, value) => onFiltersChange({ ...filters, full_code: value })}
                InputProps={{
                  label: 'کد + کد منطقه',
                  placeholder: 'کد + کد منطقه'
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <AsyncAutocomplete
                entity='international'
                field='zone'
                disabled={filters.level > 0}
                value={filters.zone}
                onChange={(e, value) => onFiltersChange({ ...filters, zone: value })}
                InputProps={{ label: 'ناحیه', placeholder: 'ناحیه' }}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <CustomTextField
                value={filters.range_min || ''}
                type='number'
                disabled={filters.level > 0}
                fullWidth
                label='کمینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_min: e.target.value })}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                value={filters.range_max || ''}
                type='number'
                disabled={filters.level > 0}
                fullWidth
                label='بیشینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_max: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='operator'
                disabled={filters.level > 0}
                value={filters.operator}
                onChange={(e, value) => onFiltersChange({ ...filters, operator: value })}
                InputProps={{ label: 'بهره بردار', placeholder: 'نام بهره بردار' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='type'
                disabled={filters.level > 0}
                value={filters.type}
                onChange={(e, value) => onFiltersChange({ ...filters, type: value })}
                InputProps={{ label: 'نوع ', placeholder: 'نوع' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='sub_type'
                disabled={filters.level > 0}
                value={filters.sub_type}
                onChange={(e, value) => onFiltersChange({ ...filters, sub_type: value })}
                InputProps={{ label: 'زیر نوع', placeholder: 'نام زیر نوع' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='code'
                disabled={filters.level > 0}
                value={filters.code}
                onChange={(e, value) => onFiltersChange({ ...filters, code: value })}
                InputProps={{ label: 'کد منطقه', placeholder: 'کد' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='region'
                disabled={filters.level > 0}
                value={filters.region}
                onChange={(e, value) => onFiltersChange({ ...filters, region: value })}
                InputProps={{ label: 'کد', placeholder: 'پیش شماره' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='code'
                disabled={filters.level > 0}
                value={filters.code}
                onChange={(e, value) => onFiltersChange({ ...filters, code: value })}
                InputProps={{ label: 'کد منطقه', placeholder: 'کد' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='country'
                disabled={filters.level > 0}
                value={filters.country}
                onChange={(e, value) => onFiltersChange({ ...filters, country: value })}
                InputProps={{ label: 'کشور', placeholder: 'کشور' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='document_number'
                disabled={filters.level > 0}
                value={filters.document_number}
                onChange={(e, value) => onFiltersChange({ ...filters, document_number: value })}
                InputProps={{ label: 'سند', placeholder: 'سند' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='reference_number'
                disabled={filters.level > 0}
                value={filters.reference_number}
                onChange={(e, value) => onFiltersChange({ ...filters, reference_number: value })}
                InputProps={{ label: 'مرجع', placeholder: 'مرجع' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                entity='international'
                field='location'
                disabled={filters.level > 0}
                value={filters.location}
                onChange={(e, value) => onFiltersChange({ ...filters, location: value })}
                InputProps={{ label: 'مکان', placeholder: 'مکان' }}
              />
            </Grid>

          </Grid>
        </CardContent>
      </Collapse>
    </Card>
  )
}

export default InternationalPrefixCard
