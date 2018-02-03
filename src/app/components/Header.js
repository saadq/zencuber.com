/**
 * @flow
 */

import React from 'react'
import styled from 'styled-components'
import { primary } from '../../common/colors'

const Header = styled.header`
  position: absolute;
  top: 24px;
  left: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: ${primary};
`

function TopBar() {
  return (
    <Header>
      <i className="mdi mdi-cube-outline" />
      zen
    </Header>
  )
}

export default TopBar
