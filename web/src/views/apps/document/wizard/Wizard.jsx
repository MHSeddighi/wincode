'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import MuiStepper from '@mui/material/Stepper'
import styled from '@mui/material/styles/styled'

import classnames from 'classnames'

import Button from '@mui/material/Button'

import { Grid } from '@mui/material'

import { toast } from 'react-toastify'

import CustomAvatar from '@core/components/mui/Avatar'

import DirectionalIcon from '@components/DirectionalIcon'


// Styled Component Imports
import StepperWrapper from '@core/styles/stepper'


// Styled Components
const Stepper = styled(MuiStepper)(({ theme }) => ({
  justifyContent: 'center',
  '& .MuiStep-root': {
    '& + i': {
      display: 'none',
      color: 'var(--mui-palette-text-secondary) !important'
    },
    '& .MuiStepLabel-label': {
      display: 'flex',
      cursor: 'pointer',
      alignItems: 'center',
      paddingBlock: theme.spacing(5),
      svg: {
        marginInline: theme.spacing(1.5),
        fill: 'var(--mui-palette-text-primary)'
      },
      '&.Mui-active, &.Mui-completed': {
        '& .MuiTypography-root': {
          color: 'var(--mui-palette-primary-main)'
        },
        '& svg': {
          fill: 'var(--mui-palette-primary-main)'
        }
      }
    },
    '&.Mui-completed + i': {
      color: 'var(--mui-palette-primary-main) !important'
    },
    [theme.breakpoints.up('md')]: {
      paddingBottom: 0,
      '& + svg': {
        display: 'block'
      },
      '& .MuiStepLabel-label': {
        display: 'block'
      }
    }
  }
}))

const getStepContent = (steps, step, handleNext, state, setState) => {
  return steps[step].render({ state, setState })
}

const Wizard = ({ steps, initial, onSubmit, handleClose }) => {
  // States
  const [activeStep, setActiveStep] = useState(0)
  const [state, setState] = useState(initial)

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      if (onSubmit) {
        if (state?.raw.length > 0) {
          // console.log(state)
          onSubmit(state)
        } else {
          toast.error('هیچ پیش شماره ای وارد نشده است.')
        }

      }

      return
    }

    setActiveStep(activeStep + 1)
  }

  const handleBack = () => {
    if (activeStep === 0) {
      handleClose()

      return
    }

    setActiveStep(activeStep - 1)
  }

  return (
    <Card>
      <CardContent>
        <Grid container className='justify-between'>
          <Button variant='tonal' color='secondary' onClick={handleBack}>
            بازگشت
          </Button>
          {activeStep === steps.length - 1 ? (
            <Button variant='contained' color='success' onClick={handleNext}>
              تایید
            </Button>
          ) : (
            <Button variant='contained' onClick={handleNext}>
              ادامه
            </Button>
          )}
        </Grid>
        <StepperWrapper>
          <Stepper
            activeStep={activeStep}
            connector={
              <DirectionalIcon
                ltrIconClass='tabler-chevron-right'
                rtlIconClass='tabler-chevron-left'
                className='mli-12 hidden md:block text-xl text-textDisabled'
              />
            }
          >
            {steps.map((step, index) => {
              return (
                <Step key={index} onClick={() => setActiveStep(index)}>
                  <StepLabel
                    icon={
                      <CustomAvatar skin='light' variant='rounded' color='primary' size={34}>
                        <i className={classnames(step.icon, 'text-[22px]')} />
                      </CustomAvatar>
                    }
                    className='text-center'
                  >
                    <Typography className='step-title'>{step.title}</Typography>
                  </StepLabel>
                </Step>
              )
            })}
          </Stepper>
        </StepperWrapper>
      </CardContent>
      <Divider />

      <CardContent>{getStepContent(steps, activeStep, handleNext, state, setState)}</CardContent>
    </Card>
  )
}

export default Wizard
