import { cn } from '@/lib/utils'

export function BentoGrid({ children, className }) {
  return (
    <div className={cn('grid grid-cols-3 gap-4 auto-rows-[minmax(120px,auto)]', className)}>
      {children}
    </div>
  )
}

export function BentoCard({ className, Icon, name, description, children }) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6',
        'transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10',
        className
      )}
    >
      <div className="relative z-10 flex flex-col gap-3 h-full">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/30 transition-colors">
            <Icon size={20} />
          </div>
        )}
        {name && <h3 className="text-base font-semibold text-white">{name}</h3>}
        {description && <p className="text-sm text-white/50 leading-relaxed">{description}</p>}
        {children}
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}
