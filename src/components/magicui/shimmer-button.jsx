import { cn } from '@/lib/utils'

export function ShimmerButton({ children, className, onClick, ...props }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300',
        'bg-gradient-to-r from-violet-600 to-indigo-600',
        'before:absolute before:inset-0 before:-translate-x-full before:animate-shimmer before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent',
        'hover:shadow-violet-500/25 hover:shadow-2xl hover:scale-105 active:scale-95',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
