import { useEffect, useState } from 'react'

import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

import client from '@/libs/api'
import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import { digitsEnToFa } from '@persian-tools/persian-tools'

const TaskState = ({ taskId, pageId, ...props }) => {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(0)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const storedTaskId = localStorage.getItem(pageId)

    if (storedTaskId) {
      setOpen(true)
      setSuccess(false)
      setValue(0)
      refresh()

      const id = setInterval(refresh, 3000)

      return () => clearInterval(id)
    }
  }, [])

  useEffect(() => {
    if (taskId) {
      localStorage.setItem(pageId, taskId)
      setOpen(true)
      setSuccess(false)
      setValue(0)

      const id = setInterval(refresh, 3000)

      return () => clearInterval(id)
    }
  }, [taskId])

  const refresh = async () => {
    if (!localStorage.getItem(pageId)) return

    const task = localStorage.getItem(pageId)
    const res = await client.get('state', { params: { task } })
    const data = res.data

    if (data.state === 'SUCCESS') {
      localStorage.removeItem(pageId)
      setSuccess(true)
      setValue(100)
    } else {
      setValue(data.result?.current || value)
    }
  }

  return (
    <Dialog
      open={open}
      disableEscapeKeyDown
      aria-labelledby='alert-dialog-title'
      aria-describedby='alert-dialog-description'
      onClose={(event, reason) => {
        if (reason !== 'backdropClick') {
          setOpen(false)
        }
      }}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle id='alert-dialog-title'>جزئیات پیشرفت (%{digitsEnToFa(value)})</DialogTitle>
      <DialogContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            position: 'relative',
            padding: 2
          }}
        >
          <LinearProgress
            variant='determinate'
            value={value}
            sx={{
              width: '100%',
              height: 10,
              borderRadius: 5
            }}
          />
        </Box>
      </DialogContent>
      <DialogActions className='dialog-actions-dense'>
        <Button
          onClick={() => {
            setOpen(false)
          }}
          disabled={!success}
        >
          بستن
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TaskState
