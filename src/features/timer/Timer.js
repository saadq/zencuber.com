/**
 * @flow
 */

import React, { Component, Fragment } from 'react'
import type { Node } from 'react'
import { connect } from 'react-redux'
import styled from 'styled-components'
import Pace from './Pace'
import * as TimerActions from './actions'
import * as ScrambleActions from '../scramble/actions'
import * as SolvesActions from '../tools/actions'
import { foreground, primary, danger } from '../../common/colors'
import { timeFormatter, getMean, getAverage } from '../../common/util'
import type { Scramble } from '../scramble/types'
import type { Solve, SolvesState } from '../tools/types'
import type { State } from '../../app/types'

// How long the pace bars take to fill up when there are no solves yet.
const DEFAULT_PACE = 60000

type Props = {
  children?: Node,
  pace: ?number,
  scramble: Scramble,
  status: 'paused' | 'uninitialized' | 'initializing' | 'ready' | 'running',
  startTime?: number,
  stopTime?: number,
  startTimer: (startTime: number) => mixed,
  stopTimer: (stopTime: number) => mixed,
  initializeTimer: () => mixed,
  cancelTimerInitialization: () => mixed,
  unpauseTimer: () => mixed,
  updateScramble: () => mixed,
  addSolve: (time: Solve) => mixed
}

const isTimerView = status => status === 'ready' || status === 'running'

const H1 = styled.h1`
  font-family: Avenir;
  font-size: 15vw;
  line-height: 1.3;
  color: ${(props: Props) => {
    switch (props.status) {
      case 'initializing':
        return `${danger};`
      case 'ready':
        return `${primary};`
      default:
        return `${foreground};`
    }
  }};

  @media screen and (min-width: 1120px) {
    font-size: 168px;
  }
`

/**
 * The space below the time. It has a fixed height so that the time stays in the
 * same place no matter what is shown here.
 */

const Below = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 80px;
`

class Timer extends Component<*> {
  props: Props
  interval: *

  /**
   * Sets up the keyboard listeners for the timer.
   */

  componentDidMount() {
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('keydown', this.onKeyDown)
  }

  /**
   * Remove the keypress listeners when the component unmounts.
   */

  componentWillUnmount() {
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('keydown', this.onKeyDown)
  }

  /**
   * Space is only used for the timer, so keep it from scrolling the page or
   * pressing whichever button was clicked last.
   *
   * @param e The event object.
   */

  preventSpaceDefault(e: SyntheticKeyboardEvent<*>) {
    if (e.keyCode === 32) {
      e.preventDefault()
    }
  }

  /**
   * Runs anytime a key is pressed.
   *
   * If the timer is already running, it stops.
   * If the timer isn't running and it isn't "paused", it starts initialization.
   *
   * Initialization takes 350ms to complete.
   *
   * @param e The event object.
   */

  onKeyDown = (e: SyntheticKeyboardEvent<*>) => {
    const { status, initializeTimer, updateScramble } = this.props

    this.preventSpaceDefault(e)

    if (status === 'running') {
      this.stop()
      this.saveSolve()
      updateScramble()
    } else if (e.keyCode === 32 && status === 'uninitialized') {
      initializeTimer()
    }
  }

  /**
   * Runs anytime a key is released.
   *
   * If the timer was paused, unpause it.
   * If the timer hasn't finished initializing, cancel initialization.
   * If the timer is fully initialized, start the timer.
   *
   * @param e The event object.
   */

  onKeyUp = (e: SyntheticKeyboardEvent<*>) => {
    const { status, unpauseTimer, cancelTimerInitialization } = this.props

    this.preventSpaceDefault(e)

    if (status === 'paused') {
      unpauseTimer()
      return
    }

    if (e.keyCode !== 32) {
      return
    }

    if (status === 'initializing') {
      cancelTimerInitialization()
    } else if (status === 'ready') {
      this.start()
    }
  }

  /**
   * Starts the timer.
   *
   * forceUpdate() is needed to constantly rerender the timer because the
   * state isn't changing as time passes, so we need to tell it to manually
   * calculate how much time has passed and rerender it with that.
   */

  start = () => {
    const { status, startTimer } = this.props

    if (status === 'running') {
      return
    }

    startTimer(Date.now())
    this.interval = setInterval(() => this.forceUpdate(), 10)
  }

  /**
   * Stops the timer and generates a new scramble.
   *
   * The timer is set to a "paused" state immediately after the timer stops.
   * This is to make sure that the timer doesn't immediately start again once
   * the key that you used to stop it is released.
   *
   * Instead of restarting the timer, releasing the key will just unpause it,
   * and it can be used normally again.
   */

  stop = () => {
    const { status, stopTimer } = this.props

    if (status === 'uninitialized') {
      return
    }

    stopTimer(Date.now())
    clearInterval(this.interval)
  }

  saveSolve() {
    const { scramble, addSolve } = this.props
    const time = this.getElapsedTime()
    const formattedTime = timeFormatter(time)

    const solve = {
      time,
      formattedTime,
      scramble: scramble.scrambleString
    }

    addSolve(solve)
  }

  /**
   * Calculates how much time has passed since the timer has started.
   * If the timer isn't running, just return 0.
   *
   * @return The elapsed time.
   */

  getElapsedTime(): number {
    const { startTime, stopTime } = this.props
    const elapsed = startTime ? (stopTime || Date.now()) - startTime : 0

    return elapsed
  }

  /**
   * Display the formatted time.
   */

  render() {
    const { status, pace, children } = this.props
    const elapsed = this.getElapsedTime()
    const time = timeFormatter(elapsed, status === 'running' ? 1 : 2)

    return (
      <Fragment>
        <H1 status={status}>{time}</H1>
        <Below>
          {isTimerView(status) ? (
            <Pace
              visible={status === 'running'}
              progress={Math.min(elapsed / (pace || DEFAULT_PACE), 1)}
              isOver={pace ? elapsed > pace : false}
            />
          ) : (
            children
          )}
        </Below>
      </Fragment>
    )
  }
}

/**
 * Gets the time that the current solve is paced against. This is the average
 * of the last 5 solves, or the mean of all solves if there are fewer than 5.
 *
 * @param solves The list of solves, most recent first.
 *
 * @return The pace in milliseconds, or null if there are no solves yet.
 */

function getPace(solves: SolvesState): ?number {
  const times = solves
    .filter(Boolean)
    .slice(0, 5)
    .map(solve => solve.time)

  if (times.length === 0) {
    return null
  }

  return times.length < 5 ? getMean(times) : getAverage(times)
}

function mapStateToProps(state: State) {
  return {
    pace: getPace(state.solves),
    startTime: state.timer.startTime,
    stopTime: state.timer.stopTime,
    status: state.timer.status,
    scramble: state.scramble.currScramble
  }
}

const mapDispatchToProps = {
  ...TimerActions,
  ...ScrambleActions,
  ...SolvesActions
}

export default connect(mapStateToProps, mapDispatchToProps)(Timer)
