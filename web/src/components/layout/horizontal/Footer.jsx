import { Grid, Typography } from '@mui/material'

import LayoutFooter from '@layouts/components/horizontal/Footer'
import FooterContent from './FooterContent'

const Footer = () => {
  return (
    <LayoutFooter>
      {/* <FooterContent /> */}
      <Grid item xs={12}>
        <Typography className='text-slate-400' fontSize={12} maxHeight={30}>
          {' '}
          تمامی حقوق متعلق به شرکت پیشتازان فناوری هوشمند سیمرغ می باشد.{' '}
        </Typography>
      </Grid>
    </LayoutFooter>
  )
}

export default Footer
