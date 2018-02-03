/**
 * @flow
 */

import React, { Component, Fragment } from 'react'
import { ConfirmModal, TextButton } from '../../../common/components'
import type { Solve } from '../../../app/types'

type Props = {
  solves: Array<Solve>,
  clearSolves: () => mixed
}

/**
 * Asks for confirmation before clearing all of the solves.
 */

class ClearSolves extends Component<*, *> {
  props: Props
  state = { confirming: false }

  open = () => this.setState({ confirming: true })
  close = () => this.setState({ confirming: false })

  confirm = () => {
    this.props.clearSolves()
    this.close()
  }

  render() {
    const count = this.props.solves.length

    return (
      <Fragment>
        <TextButton onClick={this.open}>clear solves</TextButton>
        {this.state.confirming && (
          <ConfirmModal
            message={
              count === 1 ? 'Clear 1 solve?' : `Clear all ${count} solves?`
            }
            confirmLabel="Clear"
            onConfirm={this.confirm}
            onCancel={this.close}
          />
        )}
      </Fragment>
    )
  }
}

export default ClearSolves
