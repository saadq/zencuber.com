/**
 * @flow
 */

import React from 'react'
import styled from 'styled-components'
import { primary } from '../../common/colors'

const Div = styled.div`
  position: absolute;
  top: 17vh;
  left: 0;
  right: 0;
  padding: 0 32px;
  color: ${primary};
  font-size: 20px;
  line-height: 1.6;
  text-align: center;
  word-spacing: 0.5em;
`

type Props = {
  scramble: string
}

function Scramble({ scramble }: Props) {
  return <Div>{scramble}</Div>
}

export default Scramble
