/**
 * @flow
 */

import React from 'react'
import { connect } from 'react-redux'
import styled from 'styled-components'
import Timer from '../../features/timer/Timer'
import Scramble from '../../features/scramble/Scramble'
import {
  Drawing,
  History,
  Solves,
  Stats
} from '../../features/tools/components'
import * as SolvesActions from '../../features/tools/actions'
import type { State, Solve } from '../types'

const Main = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  overflow: hidden;
`

const Hideable = styled.div`
  opacity: ${props => (props.hidden ? 0 : 1)};
  visibility: ${props => (props.hidden ? 'hidden' : 'visible')};
  transition: opacity 0.15s ease-out, visibility 0.15s;
`

type Props = {
  isSolving: boolean,
  scramble: {
    scrambleString: string,
    state: string
  },
  solves: Array<Solve>,
  clearSolves: () => mixed,
  removeSolve: (solveId: number) => mixed
}

/**
 * Once the timer is ready to start, everything except the logo and the timer is
 * hidden so that the scramble can't be looked at during a solve.
 */

function Home({
  isSolving,
  scramble,
  solves,
  clearSolves,
  removeSolve
}: Props) {
  return (
    <Main>
      <Timer>
        <History solves={solves} />
        <Stats solves={solves} />
      </Timer>
      <Hideable hidden={isSolving}>
        <Scramble scramble={scramble.scrambleString} />
        <Solves
          solves={solves}
          clearSolves={clearSolves}
          removeSolve={removeSolve}
        />
        <Drawing scramble={scramble.state} />
      </Hideable>
    </Main>
  )
}

function mapStateToProps(state: State) {
  return {
    isSolving:
      state.timer.status === 'ready' || state.timer.status === 'running',
    scramble: state.scramble.currScramble,
    solves: state.solves
  }
}

const mapDispatchToProps = {
  ...SolvesActions
}

export default connect(mapStateToProps, mapDispatchToProps)(Home)
