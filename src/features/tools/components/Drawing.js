/**
 * @flow
 */

import React, { Component } from 'react'
import styled from 'styled-components'
import scramby from 'scramby'

const Container = styled.div`
  position: absolute;
  right: 32px;
  bottom: 32px;
  opacity: 0.6;
  transition: opacity 0.15s ease-out;
  &:hover {
    opacity: 1;
  }
`

type Props = {
  scramble: string
}

class Drawing extends Component<*> {
  props: Props
  scrambler: *

  /**
   * Initialize scrambler before the component has mounted.
   */

  componentWillMount() {
    this.scrambler = scramby()
  }

  /**
   * Draw the scramble to the DOM when component has mounted.
   */

  componentDidMount() {
    this.updateDrawing()
  }

  /**
   * Only update if the scramble has changed.
   */

  shouldComponentUpdate(nextProps: Props) {
    return this.props.scramble !== nextProps.scramble
  }

  /**
   * Redraw to the DOM when the scramble has changed.
   */

  componentDidUpdate() {
    this.updateDrawing()
  }

  /**
   * Clears the previous scramble and redraws it based on the new scramble.
   */

  updateDrawing() {
    const { scramble } = this.props
    const { drawing } = this.refs

    drawing.innerHTML = ''
    this.scrambler.drawScramble(drawing, scramble, 200, 120)
  }

  /**
   * Display the drawing.
   */

  render() {
    return (
      <Container>
        <div ref="drawing" />
      </Container>
    )
  }
}

export default Drawing
