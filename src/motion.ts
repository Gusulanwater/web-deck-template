import { useCallback, useEffect, useRef, useState } from 'react'

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduced
}

/** Count from 0 → target with ease-out (power3-ish). */
export function useCountUp(target: number, active: boolean, duration = 1100, decimals = 2) {
  const [value, setValue] = useState(0)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!active) {
      setValue(0)
      return
    }
    if (reduced) {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setValue(target * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration, reduced])

  return Number(value.toFixed(decimals))
}

export function splitChars(text: string) {
  return [...text]
}

/** Mid-wipe chapter swap: blinds cover → swap → blinds open */
export function useChapterTransition(
  chapter: string,
  setChapter: (id: string) => void,
  reduced: boolean,
) {
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle')
  const pending = useRef<string | null>(null)
  const busy = useRef(false)

  const goTo = useCallback(
    (next: string) => {
      if (next === chapter || busy.current) return
      if (reduced) {
        setChapter(next)
        return
      }
      busy.current = true
      pending.current = next
      setPhase('cover')
      window.setTimeout(() => {
        if (pending.current) setChapter(pending.current)
        setPhase('reveal')
        window.setTimeout(() => {
          setPhase('idle')
          busy.current = false
          pending.current = null
        }, 520)
      }, 380)
    },
    [chapter, reduced, setChapter],
  )

  return { phase, goTo }
}
