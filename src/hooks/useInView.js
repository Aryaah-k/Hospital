import { useEffect, useRef, useState } from 'react'

export default function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const node = ref.current
    if (!node || isInView) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.unobserve(entry.target)
      }
    }, options)

    observer.observe(node)
    return () => observer.disconnect()
  }, [options, isInView])

  return [ref, isInView]
}
