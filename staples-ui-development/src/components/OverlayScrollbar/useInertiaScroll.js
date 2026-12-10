import { useCallback, useRef, useState } from 'react'

/**
 * Pointer-only inertia/momentum. Agnostic to paging and your custom scrollbar.
 * You pass:
 *  - movePx, setMovePxSync       : current offset + setter
 *  - getViewportMin()            : returns the negative max offset (e.g., -max(0, contentWidth - pageWidth))
 *  - onPointerDownBase/Move/Up   : the base handlers from your scrollbar hook (will be called)
 */
export default function useInertiaScroll({
  movePx,
  setMovePxSync,
  getViewportMin,
  onPointerDownBase,
  onPointerMoveBase,
  onPointerUpBase,
}) {
  const rafId = useRef(0)
  const active = useRef(false)
  const pressed = useRef(false)
  const samples = useRef([]) // [{t, x}]
  const glidingRef = useRef(false)
  const [isGliding, setIsGliding] = useState(false)

  // Tunables (tuned to feel like native)
  const TUNE = useRef({
    MAX_V: 2.4, // px/ms cap
    MIN_START: 0.02,// px/ms to start gliding
    STOP_V: 0.013, // end threshold
    FRIC_K: 0.0038, // exponential friction
    MAX_DT: 32, // clamp rAF step
    SPRING_K: 0.02, // edge spring stiffness
    SPRING_DAMP: 0.25, // edge spring damping
  })

  const cancelInertia = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current)
    rafId.current = 0
    active.current = false
    samples.current = []
    if (glidingRef.current) {
      glidingRef.current = false
      setIsGliding(false)
    }
  }, [])

  const pushSample = (t, x) => {
    const arr = samples.current
    arr.push({ t, x })
    const cutoff = t - 150
    while (arr.length > 2 && arr[0].t < cutoff) arr.shift()
  }

  const calcVelocity = () => {
    const arr = samples.current
    const n = arr.length
    if (n < 2) return 0
    const b = arr[n - 1]
    let i = n - 2
    while (i > 0 && (b.t - arr[i].t) < 60) i--
    const a = arr[i]
    const dt = b.t - a.t
    if (dt <= 0) return 0
    return (b.x - a.x) / dt // px/ms
  }

  const runGlide = (v0) => {
    const { FRIC_K, MAX_DT, STOP_V, SPRING_K, SPRING_DAMP } = TUNE.current
    let v = v0
    let x = movePx
    let last = performance.now()
    const min = getViewportMin()

    active.current = true
    glidingRef.current = true
    setIsGliding(true)

    const step = () => {
      if (!active.current) return
      const now = performance.now()
      const dt = Math.min(MAX_DT, now - last)
      last = now

      // friction decay
      v *= Math.exp(-FRIC_K * dt)

      // edge spring
      let a = 0
      if (x > 0) a += -SPRING_K * (x - 0) - SPRING_DAMP * v
      else if (x < min) a += -SPRING_K * (x - min) - SPRING_DAMP * v

      v += a * dt
      x += v * dt

      // gentle clamp
      if (x > 0) { x = 0; v *= 0.25 }
      else if (x < min) { x = min; v *= 0.25 }

      setMovePxSync(x)

      if (Math.abs(v) < STOP_V) {
        active.current = false
        glidingRef.current = false
        setIsGliding(false)
        rafId.current = 0
        return
      }
      rafId.current = requestAnimationFrame(step)
    }

    rafId.current = requestAnimationFrame(step)
  }

  const onPointerDown = useCallback((e) => {
    // only touch/pen get inertia; mouse falls back to base handlers
    if (e.pointerType && e.pointerType !== 'touch' && e.pointerType !== 'pen') {
      onPointerDownBase?.(e)
      return
    }
    cancelInertia()
    pressed.current = true
    pushSample(performance.now(), movePx)
    onPointerDownBase?.(e)
  }, [onPointerDownBase, cancelInertia, movePx])

  const onPointerMove = useCallback((e) => {
    if (pressed.current) pushSample(performance.now(), movePx)
    onPointerMoveBase?.(e)
  }, [onPointerMoveBase, movePx])

  const onPointerUp = useCallback((e) => {
    onPointerUpBase?.(e)
    if (!pressed.current) return
    pressed.current = false
    pushSample(performance.now(), movePx)

    const { MAX_V, MIN_START } = TUNE.current
    let v0 = calcVelocity()
    v0 = Math.max(-MAX_V, Math.min(MAX_V, v0))
    if (Math.abs(v0) >= MIN_START) runGlide(v0)
    else samples.current = []
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPointerUpBase, movePx])

  const onPointerCancel = useCallback((e) => {
    onPointerUpBase?.(e)
    pressed.current = false
    cancelInertia()
  }, [onPointerUpBase, cancelInertia])

  return { isGliding, cancelInertia, onPointerDown, onPointerMove, onPointerUp, onPointerCancel }
}
