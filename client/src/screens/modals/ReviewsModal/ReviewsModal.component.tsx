import React from 'react'

// ---| core |---
import { cn } from 'tools'
import { t } from 'locale'

// ---| screens |---
import Reviews, { ReviewItem } from 'screens/views/Reviews'
// ---| components |---
import Modal, { WithModalDetails, ModalProps, useModal, withModal } from 'components/popups/Modal'

// ---| self |---
import css from './ReviewsModal.module.scss'

export type ReviewsModalDetails = WithModalDetails & {
  options: ReviewItem[]
}

export type ReviewsModalProps = ModalProps

/**
 * Component description.
 * @example
 * <ReviewsModal />
 */
export const ReviewsModal = withModal((props: ReviewsModalProps) => {
  const { children, className, ...otherProps } = props
  const modal = useModal<ReviewsModalDetails>()

  return (
    <Modal
      className={cn(css.ReviewsModal, className)}
      title={t('LABEL.REVIEWS')}
      onClose={modal.close}
      {...otherProps}
    >
      <Reviews items={modal?.options} />
      {children}
    </Modal>
  )
})

ReviewsModal.displayName = 'ReviewsModal'

export default ReviewsModal
