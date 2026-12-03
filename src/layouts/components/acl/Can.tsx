import { createContext, ReactNode } from 'react'
import { AnyAbility } from '@casl/ability'
import { AbilityProvider as CaslAbilityProvider, Can } from '@casl/react'

export const AbilityContext = createContext<AnyAbility>(undefined!)

interface AbilityProviderProps {
  ability: AnyAbility
  children: ReactNode
}

export const AbilityProvider = ({ ability, children }: AbilityProviderProps) => (
  <CaslAbilityProvider value={ability}>
    <AbilityContext.Provider value={ability}>{children}</AbilityContext.Provider>
  </CaslAbilityProvider>
)

export default Can
