/**
 * @flow
 */

/**
 * Formats an elapsed amount of time to a nice-looking string.
 * Minutes are only included when needed, e.g. "32.70" or "1:01.95".
 * Extra digits are truncated rather than rounded.
 *
 * @param elapsed The amount of time that has passed in milliseconds.
 * @param decimals The number of decimal places to show (1 to 3).
 *
 * @return The formatted time.
 */

function timeFormatter(elapsed: number, decimals: number = 2): string {
  const total = Math.floor(elapsed)
  const minutes = Math.floor(total / 60000)
  const seconds = Math.floor((total % 60000) / 1000).toString()
  const fraction = (total % 1000)
    .toString()
    .padStart(3, '0')
    .slice(0, decimals)

  return minutes > 0
    ? `${minutes}:${seconds.padStart(2, '0')}.${fraction}`
    : `${seconds}.${fraction}`
}

/**
 * Calculates the mathematical mean of a list of times.
 *
 * @param times The list of times
 *
 * @return The mathematical mean of a list of times
 */

function getMean(times: Array<number>): number {
  const sum = times.reduce((acc, time) => acc + time, 0)
  const mean = sum / times.length

  return mean
}

/**
 * Removes the best 5% and worst 5% of solves and then
 * returns the mathematical mean of the remaining solves
 * in the list.
 *
 * @param times The list of times
 *
 * @return The mean of the normalized set of times
 */

function getAverage(times: Array<number>): number {
  const count = times.length
  const timesToRemove = Math.ceil(0.05 * count)
  const truncated = [...times]
    .sort((a, b) => a - b)
    .slice(timesToRemove, count - timesToRemove)

  return getMean(truncated)
}

export { timeFormatter, getMean, getAverage }
