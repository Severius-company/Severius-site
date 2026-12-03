import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [mode, setMode] = useState<'default' | 'hover' | 'drag'>('default')
  const [label, setLabel] = useState('')

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !dotRef.current || !ringRef.current) return

    const xDot = gsap.quickTo(dotRef.current, 'x', { duration: 0.12, ease: 'power3.out' })
    const yDot = gsap.quickTo(dotRef.current, 'y', { duration: 0.12, ease: 'power3.out' })
    const xRing = gsap.quickTo(ringRef.current, 'x', { duration: 0.32, ease: 'power3.out' })
    const yRing = gsap.quickTo(ringRef.current, 'y', { duration: 0.32, ease: 'power3.out' })

    const onMove = (e: PointerEvent) => {
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)

      const target = e.target as HTMLElement | null
      const dragEl = target?.closest('[data-cursor-label]') as HTMLElement | null
      if (dragEl) {
        setMode('drag')
        setLabel(dragEl.dataset.cursorLabel || 'arraste')
        return
      }
      const interactive = target?.closest('a, button, summary, input, textarea, select')
      setMode(interactive ? 'hover' : 'default')
      setLabel('')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div
      className={`sv-cursor ${mode === 'hover' ? 'sv-cursor--hover' : ''} ${
        mode === 'drag' ? 'sv-cursor--drag' : ''
      }`}
      aria-hidden="true"
    >
      <div ref={dotRef} className="sv-cursor__dot" />
      <div ref={ringRef} className="sv-cursor__ring">
        <span className="sv-cursor__label">{label}</span>
      </div>
    </div>
  )
}
