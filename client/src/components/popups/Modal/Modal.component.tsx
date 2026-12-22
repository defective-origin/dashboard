import React from 'react'

// ---| core |---
import { cn } from 'tools'

// ---| components |---
import Text from 'components/views/Text'
import Card from 'components/layouts/Card'
import Scroll from 'components/layouts/Scroll'
import Button from 'components/actions/Button'
import Portal from 'components/layouts/Portal'
import Icon, { IconVariant } from 'components/views/Icon'

// ---| self |---
import css from './Modal.module.scss'
import { initModalKey } from './Modal.hoc'


const CONTAINER_ID = initModalKey('container')

export type ModalPosition = 'center' | 'right'
export type ModalProps = {
  icon?: IconVariant
  title?: React.ReactNode
  position?: ModalPosition
  actions?: React.ReactNode
  className?: string
  children?: React.ReactNode
  onClose?: () => void
}

/**
 * Allows to show modal, drawer and other.
 *
 * Modal can be opened via
 * - Component with `open` prop
 * - Event hook `useModal` - can be called everywhere in app
 * - By url `url/:id?modal=name&arg1=123` - can be called everywhere in app
 * @example
 * <Modal name='modal-name' position='right'>some content</Modal>
 * 
 * <Modal.Container />
 *
 * const modal = useModal({ name: 'modal-name', someField: 'override' })
 */
export function Modal(props: ModalProps) {
  const { icon, position = 'center', title, actions, onClose, children, className, ...otherProps } = props

  return (
    <Portal name={CONTAINER_ID} {...otherProps}>
      <Card className={cn(css.Modal, css[position], className)} role='dialog'>
        <Card.Header p='sm'>
          <Text v='h4'>
            {icon && <Icon v={icon} />}
            {title}
          </Text>
          <Button start='close' size='sm' onClick={onClose} />
        </Card.Header>

        <Card.Content p='sm'>
          <Scroll v='y' thin />

          {children}
        </Card.Content>

        {actions && <Card.Actions p='sm' size='xxs' action='outlined' g='xs' justifies='end'>{actions}</Card.Actions>}
      </Card>
    </Portal>
  )
}

Modal.displayName = 'Modal'


export type ModalContainerProps = {
  className?: string
}

Modal.Container = (props: ModalContainerProps) => {
  return <Portal.Container name={CONTAINER_ID} {...props} />
}

export default Modal
