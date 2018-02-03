/**
 * @flow
 */

import React from 'react'
import Tooltip from 'react-tooltip'
import styled from 'styled-components'
import ClearSolves from './ClearSolves'
import { TextButton } from '../../../common/components'
import { foreground, muted, subtle } from '../../../common/colors'
import type { Solve } from '../../../app/types'

const Container = styled.div`
  position: absolute;
  bottom: 32px;
  left: 32px;
`

const List = styled.ol`
  max-height: 140px;
  margin-bottom: 12px;
  overflow-y: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media screen and (max-height: 600px) {
    max-height: 84px;
  }
`

const RemoveButton = TextButton.extend`
  padding: 0 8px;
  opacity: 0;
  &:focus {
    opacity: 1;
  }

  @media (hover: none) {
    opacity: 1;
  }
`

const Row = styled.li`
  display: flex;
  color: ${muted};
  line-height: 28px;
  &:hover {
    color: ${foreground};
  }
  &:hover ${RemoveButton} {
    opacity: 1;
  }
`

const Index = styled.span`
  min-width: 32px;
  color: ${subtle};
`

const Time = styled.span`
  min-width: 56px;
`

type Props = {
  solves: Array<Solve>,
  clearSolves: () => mixed,
  removeSolve: (solveId: number) => mixed
}

function Solves({ solves, clearSolves, removeSolve }: Props) {
  if (solves.length === 0) {
    return null
  }

  return (
    <Container>
      <List>
        {solves.map((solve, i) => (
          <Row key={solves.length - i} data-tip data-for={`${i}`}>
            <Index>{solves.length - i}</Index>
            <Time>
              {solve.formattedTime}
              <Tooltip id={`${i}`} effect="solid" place="right">
                <div>{solve.scramble}</div>
              </Tooltip>
            </Time>
            <RemoveButton
              aria-label={`Remove solve ${solves.length - i}`}
              onClick={() => removeSolve(i)}
            >
              ×
            </RemoveButton>
          </Row>
        ))}
      </List>
      <ClearSolves solves={solves} clearSolves={clearSolves} />
    </Container>
  )
}

export default Solves
