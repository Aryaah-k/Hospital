import { useEffect, useState } from 'react'

export default function useCountUp(target, duration = 1600, start = false) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return undefined

    let frameId
    let startTime

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(eased * target))
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [target, duration, start])

  return value
}
