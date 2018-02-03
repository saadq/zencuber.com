/**
 * @flow
 */

import React from 'react'
import styled from 'styled-components'
import { primary, borders } from '../../../common/colors'
import type { Solve } from '../types'

const BAR_COUNT = 60
const MIN_HEIGHT = 15

const Bars = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-shrink: 0;
  width: 480px;
  max-width: 80%;
  height: 32px;
`

const Bar = styled.span`
  width: 3px;
  background: ${props => (props.empty ? borders : primary)};
`

type Props = {
  solves: Array<Solve>
}

/**
 * Shows the times of the most recent solves as a row of bars, from
 * oldest to latest. The slowest solve shown takes up the full height. If there
 * aren't enough solves to fill the row, they are centered in it.
 */

function History({ solves }: Props) {
  const times = solves
    .slice(0, BAR_COUNT)
    .map(solve => solve.time)
    .reverse()
  const slowest = Math.max(...times, 1)
  const offset = Math.floor((BAR_COUNT - times.length) / 2)

  return (
    <Bars aria-hidden="true">
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const time = times[i - offset]
        const height = time
          ? Math.max(time / slowest * 100, MIN_HEIGHT)
          : MIN_HEIGHT

        return <Bar key={i} empty={!time} style={{ height: `${height}%` }} />
      })}
    </Bars>
  )
}

export default History
