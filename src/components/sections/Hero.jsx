import { motion } from 'framer-motion'
import { Phone, ChevronDown, Heart } from 'lucide-react'
import { HeroScene } from '@/components/three/HeroScene'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { ShimmerButton } from '@/components/magicui/shimmer-button'

const PHONE = '480-268-4579'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1b2a]">
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0d1b2a]/40 via-[#0d1b2a]/20 to-[#0d1b2a]" />

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c4a55a]/40 bg-[#c4a55a]/10 text-[#c4a55a] text-xs font-semibold tracking-widest uppercase"
        >
          <Heart size={12} className="fill-[#c4a55a]" />
          Free Senior Living Placement — Arizona
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6"
        >
          Compassionate Guidance to the{' '}
          <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
            Best Senior Living Options
          </AnimatedGradientText>
          {' '}—{' '}
          <span className="text-white/90">Free for Seniors &amp; Their Families</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Lisa's Placement takes the stress out of finding the right senior community.
          Our expert advisors personally guide families across Arizona — at no cost to you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a href={`tel:${PHONE}`}>
            <ShimmerButton className="gap-2 bg-gradient-to-r from-[#c4a55a] to-[#e8c87a] text-[#0d1b2a] font-semibold text-base px-8 py-4">
              <Phone size={18} />
              Call {PHONE}
            </ShimmerButton>
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-sm font-medium text-white/80 hover:border-[#c4a55a]/60 hover:text-white transition-all"
          >
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <a href="#services" className="text-white/30 hover:text-[#c4a55a] transition-colors animate-bounce">
            <ChevronDown size={28} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
