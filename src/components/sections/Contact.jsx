import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { AnimatedGradientText } from '@/components/magicui/animated-gradient-text'

const PHONE = '480-268-4579'

export function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const inputCls =
    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c4a55a]/50 focus:bg-white/8 transition-all'

  return (
    <section id="contact" className="py-28 px-6 bg-gradient-to-b from-[#0d1b2a] to-[#081015]">
      <div ref={ref} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#c4a55a] text-xs font-semibold tracking-widest uppercase mb-3">Get in Touch</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
            Start Your{' '}
            <AnimatedGradientText className="from-[#c4a55a] via-[#e8c87a] to-[#c4a55a]">
              Free Consultation
            </AnimatedGradientText>
          </h2>
          <p className="text-white/50 max-w-md mx-auto">
            Reach out today and let Lisa personally guide your family to the right senior living community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              { Icon: Phone, label: 'Phone', value: PHONE, href: `tel:${PHONE}` },
              { Icon: Mail, label: 'Email', value: 'lisa@lisasplacement.com', href: 'mailto:lisa@lisasplacement.com' },
              { Icon: MapPin, label: 'Location', value: 'Serving All of Arizona', href: null },
            ].map(({ Icon, label, value, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.4 }}
                className="flex items-center gap-5 p-5 rounded-2xl border border-white/8 bg-white/4 hover:border-[#c4a55a]/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#c4a55a]/15 flex items-center justify-center text-[#c4a55a] shrink-0 group-hover:bg-[#c4a55a]/25 transition-colors">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white font-medium hover:text-[#c4a55a] transition-colors text-sm">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-medium text-sm">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="p-6 rounded-2xl border border-[#c4a55a]/20 bg-[#c4a55a]/8"
            >
              <p className="text-[#c4a55a] text-sm font-semibold mb-2">Our Promise</p>
              <p className="text-white/60 text-sm leading-relaxed">
                Lisa's Placement is 100% free for seniors and their families. We are compensated
                by communities only after a successful placement — no hidden fees, ever.
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl border border-[#c4a55a]/30 bg-[#c4a55a]/8"
              >
                <div className="w-16 h-16 rounded-full bg-[#c4a55a]/20 flex items-center justify-center mb-5">
                  <Send size={28} className="text-[#c4a55a]" />
                </div>
                <h3 className="text-white font-bold text-xl mb-3">Message Sent!</h3>
                <p className="text-white/50 text-sm">
                  Lisa will personally reach out to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs mb-1.5">Your Name</label>
                    <input
                      required
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs mb-1.5">Phone Number</label>
                    <input
                      placeholder="(480) 555-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/50 text-xs mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-xs mb-1.5">How Can We Help?</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell us about your loved one's needs, timeline, and location..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <ShimmerButton
                  type="submit"
                  className="w-full gap-2 bg-gradient-to-r from-[#c4a55a] to-[#e8c87a] text-[#0d1b2a] font-semibold py-4"
                >
                  <Send size={16} />
                  Send Message — It's Free
                </ShimmerButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
