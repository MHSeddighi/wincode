import { useCallback, useMemo, useState } from 'react'

import { createFilterOptions } from '@mui/material'

import { v4 as uuidv4 } from 'uuid'

import CustomAutocomplete from '@core/components/mui/Autocomplete'
import CustomTextField from '@core/components/mui/TextField'
import { useProfile } from '@/hooks/auth'

export default function HistoryAutocomplete({ hkey, value, onChange, InputProps, ...props }) {
  const [lastOptions, setLastOptions] = useState([])
  const profile = useProfile()

  const defaultFilterOptions = createFilterOptions()

  const filterOptions = (options, state) => {
    return defaultFilterOptions(options, state).slice(0, 10)
  }

  const userKey = useMemo(() => {
    if (profile.user?.id) {
      return `${profile.user.id}-${hkey}`
    } else {
      return uuidv4()
    }
  }, [hkey, profile])

  const getHistory = useCallback(() => {
    if (typeof window !== 'undefined') {
      return JSON.parse(localStorage.getItem(userKey)) ?? []
    }

    return []
  }, [userKey])

  const putHistory = useCallback(
    item => {
      const items = JSON.parse(localStorage.getItem(userKey) || '[]')?.filter(e => e !== item)

      localStorage.setItem(userKey, JSON.stringify([item, ...items].slice(0, 100)))
    },
    [userKey]
  )

  const handleOnChange = (e, value) => {
    const newItems = value.filter(v => !lastOptions.includes(v))

    setLastOptions(value)

    for (const newItem of newItems) {
      putHistory(newItem)
    }

    onChange(e, value)
  }

  return (
    <CustomAutocomplete
      multiple
      limitTags={4}
      freeSolo
      getOptionLabel={option => option}
      filterOptions={filterOptions}
      options={getHistory()}
      autoComplete
      includeInputInList
      filterSelectedOptions
      value={value}
      noOptionsText='تاریخچه وجود ندارد'
      onChange={handleOnChange}
      renderInput={params => <CustomTextField {...params} {...InputProps} />}
      {...props}
    />
  )
}
