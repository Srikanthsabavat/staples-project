import { useLayoutEffect, useState } from 'react'

/** Tracks viewport.clientWidth and content.scrollWidth with ResizeObserver. */
export default function useMeasureViewportContent(getViewportEl, getContentEl) {
  const [pageWidth, setPageWidth] = useState(0)
  const [contentWidth, setContentWidth] = useState(0)

  useLayoutEffect(() => {
    const vp = getViewportEl?.() || null
    const ct = getContentEl?.() || null
    if (!vp || !ct) return

    const measure = () => {
      const vpw = vp.clientWidth || 0
      const cw = ct.scrollWidth || ct.clientWidth || 0
      if (vpw !== pageWidth) setPageWidth(vpw)
      if (cw !== contentWidth) setContentWidth(cw)
    }
    measure()

    if (typeof ResizeObserver === 'undefined') return
    const ro1 = new ResizeObserver(measure)
    const ro2 = new ResizeObserver(measure)
    ro1.observe(vp)
    ro2.observe(ct)
    return () => { ro1.disconnect(); ro2.disconnect() }
  }, [getViewportEl, getContentEl, pageWidth, contentWidth])

  return { pageWidth, contentWidth }
}
