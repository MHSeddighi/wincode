'use client'

import { useState } from 'react'

import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import MenuItem from '@mui/material/MenuItem'

import { Autocomplete, Collapse, IconButton } from '@mui/material'

import classNames from 'classnames'

import CustomTextField from '@core/components/mui/TextField'

const DocumentCard = ({ filters, onFiltersChange }) => {
  const [collapse, setCollapse] = useState(false)

  return (
    <Card>
      <CardHeader
        title='فیلتر ها'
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
                onChange={(e, value) => onFiltersChange({ ...filters, document__number: value })}
                renderInput={params => <CustomTextField {...params} label='سند' placeholder='شماره سند' />}
              />
            </Grid>

            <Grid item xs={6} sm={3}>
              <CustomTextField
                label='کمینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_min: e.target.value })}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <CustomTextField
                label='بیشینه طول ارقام'
                onChange={e => onFiltersChange({ ...filters, range_max: e.target.value })}
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <Autocomplete
                multiple
                limitTags={3}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, operator: value })}
                renderInput={params => <CustomTextField {...params} label='بهره بردار' placeholder='نام بهره بردار' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, region: value })}
                renderInput={params => <CustomTextField {...params} label='کد استان' placeholder='کد' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, code: value })}
                renderInput={params => <CustomTextField {...params} label='کد' placeholder='پیش شماره' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, state: value })}
                renderInput={params => <CustomTextField {...params} label='استان' placeholder='نام استان' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, city: value })}
                renderInput={params => <CustomTextField {...params} label='شهرستان' placeholder='نام شهرستان' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, scpc: value })}
                renderInput={params => <CustomTextField {...params} label='SC/PC' placeholder='SC/PC' />}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                limitTags={2}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, center_name: value })}
                renderInput={params => <CustomTextField {...params} label='مرکز' placeholder='نام مرکز' />}
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <Autocomplete
                multiple
                limitTags={4}
                options={[]}
                freeSolo
                onChange={(e, value) => onFiltersChange({ ...filters, center_type: value })}
                renderInput={params => <CustomTextField {...params} label='نوع مرکز' placeholder='نوع مرکز' />}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Collapse>
    </Card>
  )
}

export default DocumentCard
