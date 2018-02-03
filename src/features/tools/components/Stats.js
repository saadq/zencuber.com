/**
 * @flow
 */

import React from 'react'
import styled from 'styled-components'
import { timeFormatter, getMean, getAverage } from '../../../common/util'
import { primary, subtle } from '../../../common/colors'
import type { Solve } from '../types'

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 24px;
  color: ${primary};
  line-height: 24px;
`

const Stat = styled.span`
  margin: 0 16px;
`

const Label = styled.span`
  margin-right: 8px;
  color: ${subtle};
`

const COUNTS = [3, 5, 12, 50, 100]

type Props = {
  solves: Array<Solve>
}

/**
 * Return the average of the most recent `n` solves,
 * where `n` is either 3, 5, 12, 50, or 100.
 *
 * In the case that `n` is 3, simply return the mean.
 *
 * @param solves The list of solves, most recent first
 * @param count The amount of solves to calculate the statistic for
 *
 * @return The formatted statistic
 */

function getStat(solves: Array<Solve>, count: number): string {
  const times = solves.slice(0, count).map(solve => solve.time)
  const average = count === 3 ? getMean(times) : getAverage(times)

  return timeFormatter(average)
}

/**
 * Shows the averages that there are enough solves for.
 */

function Stats({ solves }: Props) {
  if (solves.length === 0) {
    return <List>hold space to start</List>
  }

  return (
    <List>
      {COUNTS.filter(count => solves.length >= count).map(count => (
        <Stat key={count}>
          <Label>{count === 3 ? 'mo3' : `ao${count}`}</Label>
          {getStat(solves, count)}
        </Stat>
      ))}
    </List>
  )
}

export default Stats
