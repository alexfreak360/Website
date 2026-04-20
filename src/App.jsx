import { motion } from 'framer-motion'
import {
  Zap, Shield, Layers, Globe, Code2, Sparkles,
  ArrowRight, GitBranch, Star
} from 'lucide-react'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { Particles } from '@/components/magicui/particles'
import { MagicCard } from '@/components/magicui/magic-card'
import { BentoGrid, BentoCard } from '@/components/magicui/bento-grid'
import { NumberTicker } from '@/components/magicui/number-ticker'
import { AnimatedBeam } from '@/components/magicui/animated-beam'
import { TypingAnimation } from '@/components/magicui/typing-animation'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

const FEATURES = [
  { Icon: Zap, name: 'Blazing Fast', description: 'Optimized for performance with sub-100ms response times out of the box.', className: 'col-span-1 row-span-2' },
  { Icon: Shield, name: 'Secure by Default', description: 'Enterprise-grade security baked in at every layer.' },
  { Icon: Layers, name: 'Composable', description: 'Mix and match components to build exactly what you need.' },
  { Icon: Globe, name: 'Global CDN', description: 'Deploy to 300+ edge locations worldwide for ultra-low latency.', className: 'col-span-2' },
  { Icon: Code2, name: 'Developer First', description: 'Intuitive API with full TypeScript support and live docs.' },
  { Icon: Sparkles, name: 'AI-Powered', description: 'Intelligent defaults and suggestions powered by machine learning.' },
]

const STATS = [
  { value: 50000, label: 'Developers', suffix: '+' },
  { value: 99, label: 'Uptime SLA', suffix: '%' },
  { value: 120, label: 'Countries', suffix: '+' },
  { value: 4200000, label: 'Requests/day', suffix: '+' },
]

export default function App() {
  return (
    <div className="min-h-screen bg-[#08090d] text-white overflow-x-hidden">

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <Particles quantity={100} color="#a855f7" />
        <AnimatedBeam />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium tracking-wide uppercase">
            <Sparkles size={12} />
            Powered by 21st.dev Magic UI
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-5xl sm:text-7xl font-bold leading-tight tracking-tight mb-4"
        >
          Build{' '}
          <AnimatedGradientText>
            <TypingAnimation
              words={['Beautiful', 'Powerful', 'Fast', 'Modern']}
            />
          </AnimatedGradientText>
          <br />
          Websites
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="max-w-xl text-lg text-white/50 mb-10 leading-relaxed"
        >
          Craft stunning, animated interfaces with Magic UI components — built on
          Framer Motion, Tailwind CSS, and React.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <ShimmerButton className="gap-2">
            Get Started <ArrowRight size={16} />
          </ShimmerButton>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-sm font-medium text-white/70 hover:border-white/30 hover:text-white transition-all">
            <GitBranch size={16} /> View on GitHub
          </button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-16 flex items-center gap-6 text-white/30 text-sm"
        >
          <span className="flex items-center gap-1.5">
            <Star size={14} className="text-yellow-400 fill-yellow-400" /> 4.9 / 5 rating
          </span>
          <span>·</span>
          <span>No credit card required</span>
          <span>·</span>
          <span>Free forever plan</span>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map(({ value, label, suffix }, i) => (
            <motion.div
              key={label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="text-center"
            >
              <p className="text-3xl font-bold text-white">
                <NumberTicker value={value} />
                {suffix}
              </p>
              <p className="text-sm text-white/40 mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features bento */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything you need to{' '}
              <AnimatedGradientText>ship faster</AnimatedGradientText>
            </h2>
            <p className="text-white/40 max-w-md mx-auto">
              A complete toolkit of animated components, ready to drop into any project.
            </p>
          </motion.div>

          <BentoGrid className="max-w-5xl mx-auto">
            {FEATURES.map(({ Icon, name, description, className }, i) => (
              <motion.div
                key={name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.5}
                className={className}
              >
                <BentoCard Icon={Icon} name={name} description={description} className="h-full" />
              </motion.div>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative max-w-2xl mx-auto text-center"
        >
          <MagicCard className="py-16 px-8">
            <Sparkles className="mx-auto mb-4 text-violet-400" size={32} />
            <h2 className="text-3xl font-bold mb-4">
              Ready to build something{' '}
              <AnimatedGradientText>magical?</AnimatedGradientText>
            </h2>
            <p className="text-white/40 mb-8">
              Join thousands of developers shipping better products with Magic UI.
            </p>
            <ShimmerButton>
              Start for free <ArrowRight size={16} />
            </ShimmerButton>
          </MagicCard>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-white/5 text-center text-white/30 text-sm">
        <div className="flex items-center justify-center gap-6 mb-4">
          <a href="#" className="hover:text-white/60 transition-colors flex items-center gap-1.5">
            <GitBranch size={16} /> GitHub
          </a>
          <a href="#" className="hover:text-white/60 transition-colors flex items-center gap-1.5">
            <Globe size={16} /> Globe
          </a>
        </div>
        <p>Built with 21st.dev Magic UI · Framer Motion · Tailwind CSS</p>
      </footer>
    </div>
  )
}
