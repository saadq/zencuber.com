/**
 * @flow
 */

import type { SolvesState } from './types'

const STORAGE_KEY = 'zencuber:solves'

/**
 * Loads the saved solves from local storage.
 * Falls back to an empty list if nothing usable is saved or if
 * local storage isn't available.
 *
 * @return The saved solves.
 */

function loadSolves(): SolvesState {
  try {
    const solves = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(solves) ? solves : []
  } catch (err) {
    return []
  }
}

/**
 * Saves the solves to local storage.
 *
 * @param solves The list of solves to save.
 */

function saveSolves(solves: SolvesState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(solves))
  } catch (err) {
    console.warn('Unable to save solves:', err)
  }
}

export { loadSolves, saveSolves }
