import React, { useCallback, useEffect, useMemo, useState } from 'react'

// ---| core |---
import { emitEvent, initEventName, useEvent } from 'hooks'

// ---| components |---
// ---| self |---
import css from './Modal.module.scss'
import { ModalContext, ModalContextValue } from './Modal.context'


export const initModalKey = (name?: string) => initEventName(['modal', name])

export type WithModalDetails = {
  /** insert to named container and open this modal by name */
  name: string // TODO: d.ts extend interface depends on name
  onClose?: () => void
  [key: string]: any
}

export function withModal<P extends object>(
  WrappedComponent: React.ComponentType<P>,
) {
  const ComponentWithTrigger = (props: P & WithModalDetails) => {
    const { name, onClose, ...otherProps } = props
    const [options, setOptions] = useState<object | null>(null)
    const close = useCallback(() => {
      setOptions(null)
      onClose?.()
    }, [onClose])

    // listen to open modal event
    useEvent(initModalKey(), e => {
      const { detail } = e as CustomEvent
      if (detail.name === name) {
        setOptions(detail)
        // TODO: add url param modal=modal_name and remove it on close
        // TODO: via signals or object
      } else if (!options) {
        close()
      }
    })
    // TODO: open modal by url (/url/:id?modal=name&arg1=123) useParams searchParams

    // listen click outside
    useEffect(() => {
      if (!options) return

      const handleClick = (event: MouseEvent) => {
        if (!(event.target as Element).closest(`.${css.Modal}`)) {
          close()
        }
      }

      document.addEventListener('pointerdown', handleClick)

      return () => {
        document.removeEventListener('pointerdown', handleClick)
      }
    }, [close, options])

    const context = useMemo<ModalContextValue>(() => ({ ...options, close }), [options, close])

    return (
      <ModalContext value={context}>
        {/* prevent opening modal if there is extra requests there */}
        {options && <WrappedComponent {...otherProps as P} />}
      </ModalContext>
    )
  }

  ComponentWithTrigger.displayName = `withModal(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`

  return ComponentWithTrigger
}

// TODO: change interface to modal(name, options)
export const modal = (detail: WithModalDetails) => emitEvent(initModalKey(), detail)
