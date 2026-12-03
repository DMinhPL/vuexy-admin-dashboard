// ** MUI Imports
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

// ** Demo Components Imports
import StepperCustomVertical from 'src/views/forms/form-wizard/StepperCustomVertical'
import StepperCustomHorizontal from 'src/views/forms/form-wizard/StepperCustomHorizontal'
import StepperAlternativeLabel from 'src/views/forms/form-wizard/StepperAlternativeLabel'
import StepperVerticalWithNumbers from 'src/views/forms/form-wizard/StepperVerticalWithNumbers'
import StepperLinearWithValidation from 'src/views/forms/form-wizard/StepperLinearWithValidation'
import StepperVerticalWithoutNumbers from 'src/views/forms/form-wizard/StepperVerticalWithoutNumbers'

const FormWizard = () => {
  return (
    <Grid container spacing={6}>
      <Grid size={12}>
        <Typography variant='h6'>Linear Stepper with Validation</Typography>
      </Grid>
      <Grid size={12}>
        <StepperLinearWithValidation />
      </Grid>
      <Grid sx={{ pt: theme => `${theme.spacing(8)} !important` }} size={12}>
        <Typography variant='h6'>Alternative Label</Typography>
      </Grid>
      <Grid size={12}>
        <StepperAlternativeLabel />
      </Grid>
      <Grid size={12}>
        <StepperVerticalWithNumbers />
      </Grid>
      <Grid size={12}>
        <StepperVerticalWithoutNumbers />
      </Grid>
      <Grid sx={{ pt: theme => `${theme.spacing(8)} !important` }} size={12}>
        <Typography variant='h6'>Custom Horizontal Stepper</Typography>
      </Grid>
      <Grid size={12}>
        <StepperCustomHorizontal />
      </Grid>
      <Grid sx={{ pt: theme => `${theme.spacing(8)} !important` }} size={12}>
        <Typography variant='h6'>Custom Vertical Stepper</Typography>
      </Grid>
      <Grid size={12}>
        <StepperCustomVertical />
      </Grid>
    </Grid>
  )
}

export default FormWizard
