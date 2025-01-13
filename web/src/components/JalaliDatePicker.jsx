import { AdapterDateFnsJalali } from '@mui/x-date-pickers/AdapterDateFnsJalaliV3'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'

import { DatePicker } from '@mui/x-date-pickers/DatePicker'

import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight'

import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft'

import CustomTextField from '@core/components/mui/TextField'

function JalaliDatePicker({ value, setValue, label, onKeyDown }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
      <DatePicker
        label={label}
        value={value}
        onChange={newValue => setValue(newValue)}
        slotProps={{
          textField: { fullWidth: true, onKeyDown }
        }}
        slots={{
          textField: CustomTextField,
          leftArrowIcon: KeyboardArrowRight,
          rightArrowIcon: KeyboardArrowLeft
        }}
      />
    </LocalizationProvider>
  )
}

export default JalaliDatePicker
