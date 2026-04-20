import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { UserPlus, Gift, Handshake, ArrowRight } from 'lucide-react'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { MagicCard } from '@/components/magicui/magic-card'

const STEPS = [
  {
    Icon: UserPlus,
    step: '01',
    title: 'Refer a Family',
    description:
      "Know a family searching for senior living? Connect them with Lisa's Placement and give them the gift of expert guidance.",
  },
  {
    Icon: Handshake,
    step: '02',
    title: 'We Handle Everything',
    description:
      'Lisa personally takes over — listening, advising, touring communities, and finding the perfect match.',
  },
  {
    Icon: Gift,
    step: '03',
    title: 'They Find Home',
    description:
      "Once their loved one is placed in the right community, your referral has made a real, lasting difference in someone's life.",
  },
]

export function Referrals() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="referrals" className="py-28 px-6 bg-gradient-to-b from-[#081015] to-[#0d1b2a]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#c4a55a] text-xs font-semibold tracking-widest uppercase mb-3">Referral Program</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
            Help Someone Find{' '}
            <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
              Their Perfect Home
            </AnimatedGradientText>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">
            Healthcare professionals, social workers, discharge planners, and community members —
            we welcome referrals from anyone who cares about seniors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {STEPS.map(({ Icon, step, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative"
            >
              <MagicCard className="h-full">
                <div className="text-[#c4a55a]/30 text-5xl font-black mb-4 leading-none">{step}</div>
                <div className="w-10 h-10 rounded-xl bg-[#c4a55a]/15 flex items-center justify-center text-[#c4a55a] mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{description}</p>
              </MagicCard>
              {i < STEPS.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-3 z-10 -translate-y-1/2 text-[#c4a55a]/40">
                  <ArrowRight size={20} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center"
        >
          <a
            href="tel:480-268-4579"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#c4a55a]/40 bg-[#c4a55a]/10 text-[#c4a55a] font-semibold text-sm hover:bg-[#c4a55a]/20 transition-all"
          >
            Call to Make a Referral <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
