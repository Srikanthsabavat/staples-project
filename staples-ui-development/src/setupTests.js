import '@testing-library/jest-dom'
import axe from 'axe-core'

jest.setTimeout(20000)

// -----------------------------
// Basic environment mocks
// -----------------------------
window.scrollTo = jest.fn()
window.matchMedia = () => true

Object.defineProperty(window.HTMLCanvasElement.prototype, 'getContext', {
  writable: true,
  value: jest.fn(() => ({
    clearRect: jest.fn(),
    fillRect: jest.fn(),
    fillText: jest.fn(),
    measureText: jest.fn(() => ({ width: 0 })),
  })),
})

// -----------------------------
// Axe helper
// -----------------------------
const axeCore = async (container, options = {}) => {
  const startTime = Date.now()

  const result = await axe.run(container, {
    rules: {
      // jsdom does not reliably support layout/color checks
      'color-contrast': { enabled: false },
    },
    ...options,
  })

  const durationMs = Date.now() - startTime

  return {
    ...result,
    durationMs,
    durationSeconds: Number((durationMs / 1000).toFixed(2)),
  }
}

// -----------------------------
// Expose globally
// -----------------------------
Object.defineProperty(global, 'axeCore', {
  value: axeCore,
})

// -----------------------------
// ResizeObserver mock
// -----------------------------
class ResizeObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserver,
})

Object.defineProperty(global, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserver,
})
