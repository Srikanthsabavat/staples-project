import { useLayoutEffect, useState } from 'react'

/** Computes per-tile {left,right} from a refs array. */
export default function useTileGeometry(getEls, deps = []) {
  const [tilesGeom, setTilesGeom] = useState([])

  useLayoutEffect(() => {
    const els = (getEls?.() || []).filter(Boolean)
    if (!els.length) return
    const geom = els.map((el) => {
      const left = el.offsetLeft
      const right = left + el.offsetWidth
      return { left, right }
    })
    setTilesGeom(geom)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return tilesGeom
}
