// ** React Imports
import { ReactNode, ReactElement } from 'react'

// ** ateMUI Imports
import { CardProps } from '@mui/material/Card'

export type CardSnippetProps = CardProps & {
  id?: string
  title: string
  children: ReactNode
  code: {
    tsx: ReactElement<any> | null
    jsx: ReactElement<any> | null
  }
  className?: string
}
