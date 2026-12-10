// ScrollbarUtil.js
/* eslint-disable no-console */
import globalRoot from 'window-or-global'
import { disableEnableScroll as _toggleScroll } from './helpers'

const ScrollbarUtil = (() => {
  let counter = 0
  let owners = []
  let logging = false
  const root = globalRoot?.document?.documentElement
  const body = globalRoot?.document?.body

  let enforcementInterval = null // enforce lock
  const ENFORCE_EVERY_MS = 1000

  const log = (...args) => {
    if (logging) console.log('[ScrollbarUtil]', ...args)
  }

  const getCount = () => counter
  const getOwners = () => owners.slice()

  const applyState = () => {
    if (counter > 0) {
      _toggleScroll(true)
      log('scroll DISABLED; owners:', owners.slice())
    } else {
      _toggleScroll(false)
      log('scroll ENABLED; no remaining owners')
    }
  }

  // enforce lock
  const startEnforcement = () => {
    if (enforcementInterval) return // already running
    enforcementInterval = setInterval(() => {
      if (counter === 0) {
        clearInterval(enforcementInterval)
        enforcementInterval = null
        return
      }
      if (root.style.overflow !== 'hidden' || body.style.overflow !== 'hidden') {
        console.log('interval enforcement: reapplying lock')
      }
      applyState()
    }, ENFORCE_EVERY_MS)
    // log(`enforcement timer STARTED (every ${ENFORCE_EVERY_MS} ms)`);
  }

  const stopEnforcement = () => {
    if (enforcementInterval) {
      clearInterval(enforcementInterval)
      enforcementInterval = null
      log('enforcement timer STOPPED (no remaining owners)')
    }
  }

  return {
    enableLogging() {
      if (!logging) {
        logging = true
        log('logging ENABLED')
      }
    },

    disableLogging() {
      if (logging) {
        log('logging DISABLED')
        logging = false
      }
    },

    disableScroll(owner = 'anonymous') {
      if (counter === 0) log('first lock by', owner)
      counter++
      owners.push(owner)
      log(`disableScroll() by "${owner}", counter=${counter}`)
      applyState()
      startEnforcement() // <-- NEW
    },

    enableScroll(owner = 'anonymous') {
      const idx = owners.indexOf(owner)
      if (idx !== -1) {
        owners.splice(idx, 1)
        log(`enableScroll() by "${owner}"`)
      } else if (owners.length) {
        const removed = owners.shift()
        log(`no exact owner match for "${owner}", removed earliest "${removed}"`)
      } else {
        log(`enableScroll() by "${owner}" with no locks—ignoring`)
      }
      counter = Math.max(0, owners.length)
      log(`counter now ${counter}`)
      applyState()
      if (counter === 0) stopEnforcement() // <-- NEW
    },

    getCount,
    getOwners,
  }
})()

export default ScrollbarUtil
