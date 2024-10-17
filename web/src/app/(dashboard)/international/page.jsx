import Grid from '@mui/material/Grid'

import InternationalPrefixList from '@/views/apps/international'

const PrefixApp = async () => {
    return (
        <Grid container>
            <Grid item xs={12}>
                <InternationalPrefixList />
            </Grid>
        </Grid>
    )
}

export default PrefixApp
