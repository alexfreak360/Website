import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function MagicCard({ children, className }) {
  const ref = useRef(null)
  const [gradient, setGradient] = useState('')

  const onMouseMove = (e) => {
    const card = ref.current
    if (!card) return
    const { left, top } = card.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top
    setGradient(
      `radial-gradient(240px circle at ${x}px ${y}px, rgba(168,85,247,0.15), transparent 70%)`
    )
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setGradient('')}
      className={cn(
        'relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10',
        className
      )}
      style={{ background: gradient || undefined }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  )
}
