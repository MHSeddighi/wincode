'use client'

import { useState } from 'react'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'

import { v4 as uuidv4 } from 'uuid'

import { Autocomplete, Collapse, IconButton, Box, Typography } from '@mui/material'

import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Checkbox from '@mui/material/Checkbox'
import ListItemText from '@mui/material/ListItemText'

import classNames from 'classnames'

import AsyncAutocomplete from '@/components/AsyncAutocomplete'

import CustomTextField from '@core/components/mui/TextField'
import HistoryAutocomplete from '@components/HistoryAutocomplete'
import JalaliDatePicker from '@components/JalaliDatePicker'

const PrefixFiltersCard = ({ filters, showReset = false, onFiltersChange, title, open, from = 'home' }) => {
  const [collapse, setCollapse] = useState(open || false)
  const [rangeMin, setRangeMin] = useState(filters.range_min)
  const [rangeMax, setRangeMax] = useState(filters.range_max)
  const [docFrom, setDocFrom] = useState(filters.document__number__gte)
  const [docTo, setDocTo] = useState(filters.document__number__lte)
  const [dateFrom, setDateFrom] = useState(filters.document__created_at__gte)
  const [dateTo, setDateTo] = useState(filters.document__created_at__lte)

  const [searchId, setSearchId] = useState(uuidv4())
  const [anchorEl, setAnchorEl] = useState(null)
  const displayFilterOpen = Boolean(anchorEl)

  const handleDisplayFilterClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleDisplayFilterClose = () => {
    setAnchorEl(null)
  }

  const handleDisplayFilterChange = option => {
    const currentSelection = filters.is_active === undefined ? ['موجود', 'حذف شده'] : filters.is_active === true ? ['موجود'] : ['حذف شده']
    let newSelection

    if (currentSelection.includes(option)) {
      newSelection = currentSelection.filter(item => item !== option)
    } else {
      newSelection = [...currentSelection, option]
    }

    if (newSelection.includes('موجود') && newSelection.includes('حذف شده')) {
      onFiltersChange({ ...filters, is_active: undefined })
    } else if (newSelection.includes('موجود')) {
      onFiltersChange({ ...filters, is_active: true })
    } else if (newSelection.includes('حذف شده')) {
      onFiltersChange({ ...filters, is_active: false })
    } else {
      // If both are deselected, treat as 'undefined' (show all) or set a specific default
      onFiltersChange({ ...filters, is_active: undefined })
    }
  }

  const onSubmit = e => {

    const newFilters = { ...filters }

    if (rangeMin || rangeMin === 0) newFilters.range_min = rangeMin
    if (rangeMax || rangeMax === 0) newFilters.range_max = rangeMax

    if (docFrom) newFilters.document__number__gte = docFrom
    if (docTo) newFilters.document__number__lte = docTo

    if (dateFrom) newFilters.document__created_at__gte = dateFrom
    if (dateTo) newFilters.document__created_at__lte = dateTo

    onFiltersChange(newFilters)
  }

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
            {from !== 'home' && (
              <>
                <Button
                  aria-controls='display-filter-menu'
                  aria-haspopup='true'
                  onClick={handleDisplayFilterClick}
                  variant='outlined'
                  size='small'
                  endIcon={<i className='tabler-chevron-down' />}
                  sx={{ textTransform: 'none', marginRight: 2 }}
                >
                  نمایش
                </Button>
                <Menu
                  id='display-filter-menu'
                  anchorEl={anchorEl}
                  open={displayFilterOpen}
                  onClose={handleDisplayFilterClose}
                  MenuListProps={{
                    'aria-labelledby': 'basic-button'
                  }}
                >
                  <MenuItem onClick={() => handleDisplayFilterChange('موجود')}>
                    <Checkbox
                      checked={filters.is_active === true || filters.is_active === undefined}
                      indeterminate={filters.is_active === undefined && (filters.is_active !== true && filters.is_active !== false)}
                    />
                    <ListItemText primary='موجود' />
                  </MenuItem>
                  <MenuItem onClick={() => handleDisplayFilterChange('حذف شده')}>
                    <Checkbox
                      checked={filters.is_active === false || filters.is_active === undefined}
                      indeterminate={filters.is_active === undefined && (filters.is_active !== true && filters.is_active !== false)}
                    />
                    <ListItemText primary='حذف شده' />
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        }
        titleTypographyProps={{ component: 'div' }}
        action={
          from !== 'home' && (
            <IconButton size='small' aria-label='collapse' onClick={() => setCollapse(!collapse)}>
              <i className={classNames(collapse ? 'tabler-chevron-left' : 'tabler-chevron-down', 'text-xl')} />
            </IconButton>
          )
        }
      />
      <Collapse in={collapse}>
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12} sm={3}>
              <HistoryAutocomplete
                key={searchId}
                hkey='full_code_history'
                value={filters.full_code || []}
                onChange={(e, value) => onFiltersChange({ ...filters, full_code: value })}
                InputProps={{
                  label: 'کد + پیش شماره',
                  placeholder: 'کد + پیش شماره'
                }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='region'
                value={filters.region || []}
                onChange={(e, value) => onFiltersChange({ ...filters, region: value })}
                InputProps={{ label: 'کد استان', placeholder: 'کد' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='code'
                value={filters.code || []}
                onChange={(e, value) => onFiltersChange({ ...filters, code: value })}
                InputProps={{ label: 'کد', placeholder: 'پیش شماره' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='center_name'
                value={filters.center_name || []}
                onChange={(e, value) => onFiltersChange({ ...filters, center_name: value })}
                InputProps={{ label: 'مرکز', placeholder: 'نام مرکز' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='operator'
                value={filters.operator || []}
                onChange={(e, value) => onFiltersChange({ ...filters, operator: value })}
                InputProps={{ label: 'بهره بردار', placeholder: 'نام بهره بردار' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <Autocomplete
                key={searchId}
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                value={filters.document__number || []}
                onChange={(e, value) => onFiltersChange({ ...filters, document__number: value })}
                renderInput={params => <CustomTextField {...params} label='سند' placeholder='شماره سند' />}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <CustomTextField
                onKeyDown={onSubmit}
                key={searchId}
                value={docFrom}
                fullWidth
                label='از'
                onChange={e => onFiltersChange({ ...filters, document__number__gte: e.target.value })}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <CustomTextField
                onKeyDown={onSubmit}
                key={searchId}
                value={docTo}
                fullWidth
                label='تا'
                onChange={e => onFiltersChange({ ...filters, document__number__lte: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='state'
                value={filters.state || []}
                onChange={(e, value) => onFiltersChange({ ...filters, state: value })}
                InputProps={{ label: 'استان', placeholder: 'نام استان' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='city'
                value={filters.city || []}
                onChange={(e, value) => onFiltersChange({ ...filters, city: value })}
                InputProps={{ label: 'شهرستان', placeholder: 'نام شهرستان' }}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <JalaliDatePicker
                onKeyDown={onSubmit}
                label='از تاریخ'
                value={filters.document__created_at__gte}
                setValue={value => onFiltersChange({ ...filters, document__created_at__gte: value })}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <JalaliDatePicker
                onKeyDown={onSubmit}
                label='تا تاریخ'
                value={filters.document__created_at__lte}
                setValue={value => onFiltersChange({ ...filters, document__created_at__lte: value })}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <AsyncAutocomplete
                key={searchId}
                entity='prefixes'
                field='center_type'
                value={filters.center_type || []}
                onChange={(e, value) => onFiltersChange({ ...filters, center_type: value })}
                InputProps={{ label: 'نوع مرکز', placeholder: 'نوع مرکز' }}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <Autocomplete
                key={searchId}
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                value={filters.scpc || []}
                onChange={(e, value) => onFiltersChange({ ...filters, scpc: value })}
                renderInput={params => <CustomTextField {...params} label='SC/PC' placeholder='SC/PC' />}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <CustomTextField
                key={searchId}
                value={filters.range_min}
                type='number'
                fullWidth
                label='کمینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_min: e.target.value })}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                key={searchId}
                value={filters.range_max}
                type='number'
                fullWidth
                label='بیشینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_max: e.target.value })}
              />
            </Grid>

          </Grid>

          {showReset && (
            <Grid className='justify-center flex'>
              <Button
                className='mr-auto mt-5'
                variant='outlined'
                color='primary'
                type='button'
                onClick={() => {
                  onFiltersChange({
                    is_active: true,
                    history: false,
                    document__status: 'confirmed',
                    document__number__isnull: false
                  })

                  setRangeMin(undefined)
                  setRangeMax(undefined)
                  setDocFrom(undefined)
                  setDocTo(undefined)
                  setDateFrom(undefined)
                  setDateTo(undefined)

                  setSearchId(uuidv4())
                }}
              >
                بازگردانی
              </Button>
            </Grid>
          )}
        </CardContent>
      </Collapse>
    </Card>
  )
}

export default PrefixFiltersCard
