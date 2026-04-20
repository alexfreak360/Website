import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Heart, Users, Award, Clock } from 'lucide-react'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { NumberTicker } from '@/components/magicui/number-ticker'

const STATS = [
  { Icon: Users, value: 500, suffix: '+', label: 'Families Helped' },
  { Icon: Heart, value: 100, suffix: '%', label: 'Free Service' },
  { Icon: Award, value: 15, suffix: '+', label: 'Years Experience' },
  { Icon: Clock, value: 24, suffix: 'hr', label: 'Response Time' },
]

export function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6 bg-[#0d1b2a]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[#c4a55a] text-xs font-semibold tracking-widest uppercase mb-4">About Lisa's Placement</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              A Trusted Partner When{' '}
              <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
                It Matters Most
              </AnimatedGradientText>
            </h2>
            <div className="space-y-4 text-white/55 text-sm leading-relaxed">
              <p>
                Lisa's Placement was founded on a simple belief: every senior deserves to find a living
                community where they feel safe, loved, and truly at home — and their family should never
                have to navigate that journey alone.
              </p>
              <p>
                With over 15 years of experience serving Arizona families, Lisa and her team have an
                intimate knowledge of hundreds of senior communities across the state. We go beyond
                brochures — we visit facilities, build relationships, and personally vet every community
                we recommend.
              </p>
              <p>
                Our service is always free for seniors and families. We are compensated only by the
                communities where seniors choose to reside, after a successful placement.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map(({ Icon, value, suffix, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.45 }}
                className="rounded-2xl border border-white/8 bg-white/4 p-6 text-center hover:border-[#c4a55a]/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#c4a55a]/15 flex items-center justify-center text-[#c4a55a] mx-auto mb-4 group-hover:bg-[#c4a55a]/25 transition-colors">
                  <Icon size={18} />
                </div>
                <p className="text-2xl font-bold text-white mb-1">
                  {inView && <NumberTicker value={value} />}
                  {suffix}
                </p>
                <p className="text-white/40 text-xs">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
