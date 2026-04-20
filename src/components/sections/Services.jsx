import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Home, Heart, Brain, Building2, Clock } from 'lucide-react'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'

const SERVICES = [
  {
    Icon: Home,
    title: 'Independent Living',
    description:
      'Active seniors who want a maintenance-free lifestyle with social activities and amenities — while maintaining full independence.',
    color: '#1e3a5f',
    accent: '#2a5298',
  },
  {
    Icon: Heart,
    title: 'Assisted Living',
    description:
      'Personalized daily assistance with bathing, dressing, medications, and meals in a warm, home-like environment.',
    color: '#2a5298',
    accent: '#3b6dbf',
  },
  {
    Icon: Brain,
    title: 'Memory Care',
    description:
      "Specialized communities designed for those with Alzheimer's or dementia, offering secure and compassionate support.",
    color: '#1e3a5f',
    accent: '#c4a55a',
  },
  {
    Icon: Building2,
    title: 'Retirement Communities',
    description:
      'Vibrant 55+ communities offering resort-style amenities, social events, and a fulfilling active lifestyle.',
    color: '#2a5298',
    accent: '#1e3a5f',
  },
  {
    Icon: Clock,
    title: 'Respite & Short-Term Stays',
    description:
      'Temporary stays providing relief for family caregivers while ensuring your loved one receives quality care.',
    color: '#c4a55a',
    accent: '#e8c87a',
  },
]

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 cursor-default transition-all duration-300 hover:border-[#c4a55a]/40 hover:shadow-2xl hover:shadow-[#c4a55a]/10"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${service.accent}18, transparent 70%)` }}
      />
      <div className="relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${service.color}40`, color: '#c4a55a' }}
        >
          <service.Icon size={22} />
        </div>
        <h3 className="text-lg font-semibold text-white mb-3">{service.title}</h3>
        <p className="text-sm text-white/50 leading-relaxed">{service.description}</p>
      </div>
    </motion.div>
  )
}

export function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="services" className="py-28 px-6 bg-[#0d1b2a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#c4a55a] text-xs font-semibold tracking-widest uppercase mb-3">What We Offer</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
            Senior Living Options We{' '}
            <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
              Personally Match
            </AnimatedGradientText>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base leading-relaxed">
            Every family is unique. We listen deeply and hand-pick communities that fit your loved one's
            lifestyle, care needs, and budget — always at no cost.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
