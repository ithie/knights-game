import { FC, createContext, useContext, useState, ReactNode } from 'react'
import { Unit } from '../IUnit'

interface UnitsContextType {
  units: Unit[]
  setUnits: (units: Unit[]) => void
}

const UnitsContext = createContext<UnitsContextType | undefined>(undefined)

export const UnitsProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [units, setUnits] = useState<Unit[]>([
    { id: 'knight-1', type: 'KNIGHT', position: [1, 2] },
    { id: 'knight-2', type: 'KNIGHT', position: [2, 1] },
  ])

  const value = { units, setUnits }

  return <UnitsContext.Provider value={value}>{children}</UnitsContext.Provider>
}

export const useUnits = () => {
  const context = useContext(UnitsContext)
  if (context === undefined) {
    throw new Error('units must be used within a UnitsProvider')
  }
  return context
}
