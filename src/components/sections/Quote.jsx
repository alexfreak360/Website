import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Quote as QuoteIcon } from 'lucide-react'

export function QuoteSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section ref={ref} className="py-32 px-6 relative overflow-hidden bg-gradient-to-br from-[#1e3a5f] to-[#0d1b2a]">
      {/* Parallax decorative circles */}
      <motion.div
        style={{ y }}
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full border border-[#c4a55a]/10 pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-20, 30]) }}
        className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full border border-[#c4a55a]/10 pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [20, -60]) }}
        className="absolute top-1/2 left-1/4 w-40 h-40 rounded-full border border-white/5 pointer-events-none"
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="w-16 h-16 rounded-2xl bg-[#c4a55a]/20 flex items-center justify-center mx-auto mb-10"
        >
          <QuoteIcon size={28} className="text-[#c4a55a]" />
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-relaxed italic mb-10"
        >
          "Our goal is to ensure every senior finds a community that{' '}
          <span className="font-semibold text-[#c4a55a] not-italic">feels like home.</span>"
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-center justify-center gap-4"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c4a55a] to-[#e8c87a] flex items-center justify-center text-[#0d1b2a] font-bold text-sm">
            L
          </div>
          <div className="text-left">
            <p className="text-white font-semibold text-sm">Lisa</p>
            <p className="text-white/40 text-xs">Founder, Lisa's Placement · Arizona</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
