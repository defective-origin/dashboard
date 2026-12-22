import React, { useContext } from 'react'

// ---| core |---
// ---| self |---


export type ModalContextValue<T extends Record<string, any> = object> = T & {
  close: () => void
}

export const ModalContext = React.createContext<ModalContextValue | null>(null)

export const useModal = <T extends Record<string, any> = object>() => {
  const ctx = useContext<ModalContextValue | null>(ModalContext) as ModalContextValue<T>
  if (!ctx) throw new Error('useModal must be used within ModalContext')
  return ctx
}
