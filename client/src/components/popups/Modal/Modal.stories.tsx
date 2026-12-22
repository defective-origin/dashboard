import { Meta, StoryObj, field, params } from 'storybook'
import Button from 'components/actions/Button'
import Modal, { ModalProps } from './Modal.component'
import { modal, withModal } from './Modal.hoc'
import { useModal } from './Modal.context'

const VARIANTS: ModalProps['position'][] = ['center', 'right']

const meta: Meta<typeof Modal> = {
  title: 'Components/Popups/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    className: field.string(),
    title: field.reactNode(),
    children: field.reactNode(),
    position: field.variants(VARIANTS, 'ModalVariant'),
  },
}

export default meta

type Story = StoryObj<typeof Modal>

export const Demo: Story = {
  parameters: params('Modal'),
  args: {
    position: 'center',
    title: 'Title',
    actions: [
      <Button content='Confirm' color='success' />,
      <Button content='cancel' start='close' color='error' />,
    ],
  },
  render: props => {
    const ConfirmModal = withModal(() => {
      const modal = useModal<{ onSuccess?: () => void }>()

      return (
        <Modal
          title='Confirm operation'
          actions={[
            <Button content='Confirm' color='success' onClick={() => {
              modal.onSuccess?.()
              modal.close()
            }} />,
            <Button content='cancel' start='close' color='error' onClick={modal.close} />,
          ]}
          onClose={modal.close}
          {...props}
        >
          <div style={{ height: 2000 }} />
        </Modal>
      )
    })

    return (
      <div>
        <ConfirmModal name='confirm' />

        <Modal.Container />

        <Button content='Open modal' onClick={() => modal({ name: 'confirm' })} />
      </div>
    )
  },
}
