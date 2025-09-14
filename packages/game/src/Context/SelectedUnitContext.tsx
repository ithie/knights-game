import { FC, createContext, useContext, useState, ReactNode } from 'react'

interface SelectedUnitContextType {
  selectedUnitId: string | null
  setSelectedUnitId: (id: string | null) => void
}

const SelectedUnitContext = createContext<SelectedUnitContextType | undefined>(
  undefined,
)

export const SelectedUnitProvider: FC<{
  children: ReactNode
}> = ({ children }) => {
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null)

  const value = { selectedUnitId, setSelectedUnitId }

  return (
    <SelectedUnitContext.Provider value={value}>
      {children}
    </SelectedUnitContext.Provider>
  )
}

export const useSelectedUnit = () => {
  const context = useContext(SelectedUnitContext)
  if (context === undefined) {
    throw new Error(
      'useSelectedUnit must be used within a SelectedUnitProvider',
    )
  }
  return context
}
