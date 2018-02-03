/**
 * @flow
 */

import React, { Component } from 'react'
import styled from 'styled-components'
import Button from './Button'
import { accent, borders, danger } from '../colors'

const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1002;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
`

const Dialog = styled.div`
  box-sizing: border-box;
  width: 320px;
  max-width: 90%;
  padding: 24px;
  background: ${accent};
  border: 1px solid ${borders};
  border-radius: 3px;
  text-align: center;
`

const Buttons = styled.div`
  display: flex;
  margin-top: 24px;
`

const ModalButton = Button.extend`
  flex: 1;
  &:first-child {
    margin-right: 12px;
  }
`

const ConfirmButton = ModalButton.extend`
  color: ${danger};
`

type Props = {
  message: string,
  confirmLabel: string,
  onConfirm: () => mixed,
  onCancel: () => mixed
}

class ConfirmModal extends Component<*> {
  props: Props
  cancelButton: ?HTMLElement
  confirmButton: ?HTMLElement

  componentDidMount() {
    window.addEventListener('keydown', this.onKeyDown, true)
    window.addEventListener('keyup', this.onKeyUp, true)
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.onKeyDown, true)
    window.removeEventListener('keyup', this.onKeyUp, true)
  }

  /**
   * Keeps key presses from reaching the timer while the modal is open, closes
   * the modal on escape, and keeps tab moving between the two buttons.
   *
   * @param e The event object.
   */

  onKeyDown = (e: KeyboardEvent) => {
    e.stopPropagation()

    if (e.key === 'Escape') {
      this.props.onCancel()
    } else if (e.key === 'Tab') {
      e.preventDefault()

      const next =
        document.activeElement === this.cancelButton
          ? this.confirmButton
          : this.cancelButton

      if (next) {
        next.focus()
      }
    }
  }

  onKeyUp = (e: KeyboardEvent) => {
    e.stopPropagation()
  }

  render() {
    const { message, confirmLabel, onConfirm, onCancel } = this.props

    return (
      <Backdrop onClick={onCancel}>
        <Dialog
          role="dialog"
          aria-modal="true"
          aria-label={message}
          onClick={e => e.stopPropagation()}
        >
          <p>{message}</p>
          <Buttons>
            <ModalButton
              autoFocus
              innerRef={el => (this.cancelButton = el)}
              onClick={onCancel}
            >
              Cancel
            </ModalButton>
            <ConfirmButton
              innerRef={el => (this.confirmButton = el)}
              onClick={onConfirm}
            >
              {confirmLabel}
            </ConfirmButton>
          </Buttons>
        </Dialog>
      </Backdrop>
    )
  }
}

export default ConfirmModal
