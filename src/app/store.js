/**
 * @flow
 */

import { createStore, applyMiddleware } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension/developmentOnly'
import thunk from 'redux-thunk'
import { createLogger } from 'redux-logger'
import reducer from './reducer'
import { loadSolves, saveSolves } from './storage'

const middleware = [thunk]

if (process.env.NODE_ENV === 'development') {
  middleware.push(createLogger())
}

const composedMiddleware = composeWithDevTools(applyMiddleware(...middleware))
const store = createStore(reducer, { solves: loadSolves() }, composedMiddleware)

let savedSolves = store.getState().solves

store.subscribe(() => {
  const { solves } = store.getState()

  if (solves !== savedSolves) {
    savedSolves = solves
    saveSolves(solves)
  }
})

export default store
