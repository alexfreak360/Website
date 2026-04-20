import { cn } from '@/lib/utils'

export function AnimatedGradientText({ children, className }) {
  return (
    <span
      className={cn(
        'inline-block bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]',
        className
      )}
    >
      {children}
    </span>
  )
}
