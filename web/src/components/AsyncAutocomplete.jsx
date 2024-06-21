import { useEffect, useState } from 'react'

import { useQuery } from '@tanstack/react-query'

import CustomAutocomplete from '@core/components/mui/Autocomplete'
import CustomTextField from '@core/components/mui/TextField'
import client from '@/libs/api'

export default function AsyncAutocomplete({ entity, field, value, onChange, InputProps, ...props }) {
  const [inputValue, setInputValue] = useState('')
  const [q, setQ] = useState()

  const query = useQuery({
    queryKey: [entity, field, 'values', q],
    queryFn: async () => {
      const res = await client.get(`/${entity}/${field}/values`, {
        params: { q }
      })

      return res.data.results.map(r => r.value)
    }
  })

  useEffect(() => {
    const timeOutId = setTimeout(() => setQ(inputValue), 500)

    return () => clearTimeout(timeOutId)
  }, [inputValue])

  return (
    <CustomAutocomplete
      multiple
      limitTags={2}
      freeSolo
      getOptionLabel={option => (typeof option === 'string' ? option : option.value)}
      filterOptions={x => x}
      options={query.data ?? []}
      autoComplete
      includeInputInList
      filterSelectedOptions
      value={value}
      noOptionsText='نتیجه ای پیدا نشد'
      onChange={onChange}
      onInputChange={(event, newInputValue) => {
        setInputValue(newInputValue)
      }}
      renderInput={params => <CustomTextField {...params} {...InputProps} />}
      {...props}
    />
  )
}
