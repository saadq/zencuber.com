/**
 * @flow
 */

import styled from 'styled-components'
import { foreground, borders } from '../colors'

const Button = styled.button`
  padding: 10px 15px;
  background: ${borders};
  color: ${foreground};
  border: 0;
  border-radius: 2px;
  text-transform: uppercase;
  transition: background-color 0.25s ease-in;
  &:hover {
    background: black;
    cursor: pointer;
  }
`

export default Button
