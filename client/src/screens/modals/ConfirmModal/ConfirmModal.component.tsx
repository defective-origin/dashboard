import React from 'react'

// ---| core |---
import { cn } from 'tools'
import { t } from 'locale'

// ---| screens |---
// ---| components |---
import Text from 'components/views/Text'
import Button from 'components/actions/Button'
import Modal, { WithModalDetails, ModalProps, useModal, withModal } from 'components/popups/Modal'

// ---| self |---
import css from './ConfirmModal.module.scss'

export type ConfirmModalDetails = WithModalDetails & {
  content?: React.ReactNode
  onSuccess?: () => void
}

export type ConfirmModalProps = ModalProps

/**
 * Component description.
 * @example
 * <ConfirmModal />
 */
export const ConfirmModal = withModal((props: ConfirmModalProps) => {
  const { className, ...otherProps } = props
  const modal = useModal<ConfirmModalDetails>()

  return (
    <Modal
      className={cn(css.ConfirmModal, className)}
      title={t('ACTION.CONFIRM_OPERATION')}
      actions={[
        <Button content='Confirm' start='check' color='success' onClick={() => {
          modal.onSuccess?.()
          modal.close()
        }} />,
        <Button content={t('ACTION.CANCEL')} start='close' color='error' onClick={modal.close} />,
      ]}
      onClose={modal.close}
      {...otherProps}
    >
      <Text content={modal.content} />
    </Modal>
  )
})

ConfirmModal.displayName = 'ConfirmModal'

export default ConfirmModal
