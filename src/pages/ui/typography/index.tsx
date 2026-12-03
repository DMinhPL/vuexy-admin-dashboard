// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Demo Components Imports
import TypographyTexts from 'src/views/ui/typography/TypographyTexts'
import TypographyHeadings from 'src/views/ui/typography/TypographyHeadings'

const TypographyPage = () => {
  return (
    <Grid container spacing={6}>
      <Grid size={12}>
        <TypographyHeadings />
      </Grid>
      <Grid size={12}>
        <TypographyTexts />
      </Grid>
    </Grid>
  )
}

export default TypographyPage
