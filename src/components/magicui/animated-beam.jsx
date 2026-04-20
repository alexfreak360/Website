import { cn } from '@/lib/utils'

export function AnimatedBeam({ className }) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-beam',
        className
      )}
    />
  )
}
