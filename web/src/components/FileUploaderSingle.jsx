'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import Avatar from '@mui/material/Avatar'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useDropzone } from 'react-dropzone'

const FileUploaderSingle = ({ title, accept, onSelect, multiple = false }) => {
  // Hooks
  const { getRootProps, getInputProps } = useDropzone({
    multiple: multiple,
    accept,
    onDrop: acceptedFiles => {
      onSelect(acceptedFiles.map(file => Object.assign(file)))
    }
  })

  return (
    <Box
      padding={6}
      {...getRootProps({ className: 'dropzone' })}
      border='2px dashed rgba(93, 89, 98, 0.22)'
      borderRadius='6px'
    >
      <input {...getInputProps()} />
      <div className='flex items-center flex-col'>
        <Avatar variant='rounded' className='bs-12 is-12 mbe-9'>
          <i className='tabler-upload' />
        </Avatar>
        <Typography variant='h4' className='mbe-2.5'>
          {title}
        </Typography>
        {/* <Typography>
          فایل ها را اینجا رها کنید یا آن ها را{' '}
          <a href='/' onClick={e => e.preventDefault()} className='text-textPrimary no-underline'>
            انتخاب
          </a>{' '}
          کنید.
        </Typography> */}
      </div>
    </Box>
  )
}

export default FileUploaderSingle
