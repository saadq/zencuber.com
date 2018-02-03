/**
 * @flow
 */

import styled from 'styled-components'
import { foreground, subtle } from '../colors'

const TextButton = styled.button`
  padding: 0;
  background: none;
  color: ${subtle};
  border: 0;
  font: inherit;
  cursor: pointer;
  transition: color 0.15s ease-out;
  &:hover {
    color: ${foreground};
  }
`

export default TextButton
