/**
 * @flow
 */

import React, { PureComponent } from 'react'
import styled from 'styled-components'
import { primary, warning, borders } from '../../common/colors'

const BAR_COUNT = 60

const Bars = styled.div`
  display: flex;
  justify-content: space-between;
  width: 480px;
  max-width: 80%;
  height: 32px;
  opacity: ${props => (props.visible ? 1 : 0)};
  transition: opacity 0.3s ease-out;
`

const Bar = styled.span`
  width: 3px;
  background: ${props => {
    if (!props.lit) {
      return borders
    }

    return props.isOver ? warning : primary
  }};
  transition: background-color 0.3s ease-out;
`

const bars = Array.from({ length: BAR_COUNT }, (_, i) => i)

type Props = {
  visible: boolean,
  progress: number,
  isOver: boolean
}

/**
 * A row of bars that fills up over the course of a solve. The row is full once
 * `progress` reaches 1, and it stays full after that. It changes color when
 * the solve goes over the average (`isOver`).
 */

class Pace extends PureComponent<*> {
  props: Props

  render() {
    const { visible, progress, isOver } = this.props
    const litCount = Math.floor(progress * BAR_COUNT)

    return (
      <Bars visible={visible}>
        {bars.map(i => <Bar key={i} lit={i < litCount} isOver={isOver} />)}
      </Bars>
    )
  }
}

export default Pace
