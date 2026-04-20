import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Star, CheckCircle2 } from 'lucide-react'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { Phone } from 'lucide-react'

const PHONE = '480-268-4579'

const BENEFITS = [
  'VA Aid & Attendance benefit guidance',
  'Veteran-friendly community matching',
  'No out-of-pocket cost to veterans or families',
  'Help navigating VA benefits paperwork',
  'Access to specialized veteran care programs',
  'Dedicated advisor with veteran experience',
]

export function Veterans() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="veterans" className="py-28 px-6 bg-[#0d1b2a]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c4a55a]/40 bg-[#c4a55a]/10 text-[#c4a55a] text-xs font-semibold tracking-widest uppercase mb-6">
              <Shield size={12} />
              Proudly Serving Veterans
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
              FREE Resources for{' '}
              <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
                Veterans &amp; Their Families
              </AnimatedGradientText>
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              Those who served our country deserve the very best care. Lisa's Placement
              proudly offers specialized support for veterans — helping them access senior
              living options and VA benefits they've earned, completely free of charge.
            </p>
            <ul className="space-y-3 mb-10">
              {BENEFITS.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                  className="flex items-start gap-3 text-sm text-white/70"
                >
                  <CheckCircle2 size={16} className="text-[#c4a55a] mt-0.5 shrink-0" />
                  {b}
                </motion.li>
              ))}
            </ul>
            <a href={`tel:${PHONE}`}>
              <ShimmerButton className="gap-2 bg-gradient-to-r from-[#c4a55a] to-[#e8c87a] text-[#0d1b2a] font-semibold">
                <Phone size={16} />
                Call {PHONE}
              </ShimmerButton>
            </a>
          </motion.div>

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#c4a55a]/20 bg-gradient-to-br from-[#1e3a5f] to-[#0d1b2a] p-10 text-center">
              {/* Decorative stars */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                  className="absolute"
                  style={{
                    top: `${15 + i * 15}%`,
                    left: i % 2 === 0 ? `${8 + i * 5}%` : 'auto',
                    right: i % 2 !== 0 ? `${8 + i * 3}%` : 'auto',
                  }}
                >
                  <Star size={i % 2 === 0 ? 16 : 12} className="text-[#c4a55a]/40 fill-[#c4a55a]/20" />
                </motion.div>
              ))}

              <Shield size={64} className="text-[#c4a55a] mx-auto mb-6 opacity-90" />
              <h3 className="text-xl font-bold text-white mb-3">Thank You For Your Service</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                We honor every veteran by ensuring they receive the care and community they deserve —
                without navigating complex systems alone.
              </p>
              <div className="inline-flex items-center gap-2 text-[#c4a55a] text-sm font-semibold">
                <Star size={14} className="fill-[#c4a55a]" />
                100% Free for All Veterans
                <Star size={14} className="fill-[#c4a55a]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
