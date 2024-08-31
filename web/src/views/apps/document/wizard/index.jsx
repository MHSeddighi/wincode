'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import Switch from '@mui/material/Switch'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormControlLabel from '@mui/material/FormControlLabel'
import Typography from '@mui/material/Typography'

import Wizard from './Wizard'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const CreateDocument = ({ open, setOpen, steps, onSubmit, initial }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} fullScreen disableEscapeKeyDown onClose={handleClose}>
      {/* <DialogCloseButton onClick={() => setOpen(false)} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton> */}
      <DialogTitle
        variant='h4'
        className='flex flex-col gap-2 text-center p-6 sm:pbs-16 sm:pbe-6 sm:pli-16'
      ></DialogTitle>
      <DialogContent className='overflow-visible pbs-0 p-6 sm:pli-16'>
        {/* <Grid container spacing={6}> */}
        <Wizard steps={steps} onSubmit={onSubmit} initial={initial} handleClose={handleClose} />
        {/* </Grid> */}
      </DialogContent>
    </Dialog>
  )
}

export default CreateDocument
