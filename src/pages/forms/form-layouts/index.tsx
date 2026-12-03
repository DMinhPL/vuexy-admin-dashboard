// ** MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// ** Styled Component
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'

// ** Demo Components Imports
import FormLayoutsTabs from 'src/views/forms/form-layouts/FormLayoutsTabs'
import FormLayoutsBasic from 'src/views/forms/form-layouts/FormLayoutsBasic'
import FormLayoutsIcons from 'src/views/forms/form-layouts/FormLayoutsIcons'
import FormLayoutsSeparator from 'src/views/forms/form-layouts/FormLayoutsSeparator'
import FormLayoutsAlignment from 'src/views/forms/form-layouts/FormLayoutsAlignment'
import FormLayoutsCollapsible from 'src/views/forms/form-layouts/FormLayoutsCollapsible'

const FormLayouts = () => {
  return (
    <DatePickerWrapper>
      <Grid container spacing={6}>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <FormLayoutsBasic />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6
          }}
        >
          <FormLayoutsIcons />
        </Grid>
        <Grid size={12}>
          <FormLayoutsSeparator />
        </Grid>
        <Grid sx={{ pt: theme => `${theme.spacing(8)} !important` }} size={12}>
          <Typography variant='h5'>Form with Tabs</Typography>
        </Grid>
        <Grid sx={{ pt: theme => `${theme.spacing(4)} !important` }} size={12}>
          <FormLayoutsTabs />
        </Grid>
        <Grid sx={{ pt: theme => `${theme.spacing(8)} !important` }} size={12}>
          <Typography variant='h5'>Collapsible Sections</Typography>
        </Grid>
        <Grid sx={{ pt: theme => `${theme.spacing(4)} !important` }} size={12}>
          <FormLayoutsCollapsible />
        </Grid>
        <Grid size={12}>
          <FormLayoutsAlignment />
        </Grid>
      </Grid>
    </DatePickerWrapper>
  )
}

export default FormLayouts
