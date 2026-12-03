import { ChangeEvent } from 'react'
import '@mui/x-data-grid'

// Props passed through `slotProps` to the custom DataGrid toolbars / buttons used in the demo tables
declare module '@mui/x-data-grid' {
  interface ToolbarPropsOverrides {
    value: string
    clearSearch: () => void
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
  }

  interface BaseButtonPropsOverrides {
    variant?: 'text' | 'outlined' | 'contained' | 'tonal'
  }
}
