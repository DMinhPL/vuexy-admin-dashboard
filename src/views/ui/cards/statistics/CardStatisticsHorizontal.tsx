// ** MUI Imports
import Grid from '@mui/material/Grid'

// ** Type Imports
import { CardStatsHorizontalProps } from 'src/@core/components/card-statistics/types'

// ** Custom Component Import
import CardStatsHorizontal from 'src/@core/components/card-statistics/card-stats-horizontal'

const CardStatisticsHorizontal = ({ data }: { data: CardStatsHorizontalProps[] }) => {
  const renderData = data
    ? data.map((item: CardStatsHorizontalProps, index: number) => (
        <Grid
          key={index}
          size={{
            xs: 12,
            sm: 6,
            md: 3
          }}
        >
          <CardStatsHorizontal {...item} />
        </Grid>
      ))
    : null

  return (
    <Grid container spacing={6}>
      {renderData}
    </Grid>
  )
}

export default CardStatisticsHorizontal
