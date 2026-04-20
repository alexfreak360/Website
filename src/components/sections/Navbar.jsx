import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'

const PHONE = '480-268-4579'
const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Veterans', href: '#veterans' },
  { label: 'About', href: '#about' },
  { label: 'Referrals', href: '#referrals' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0d1b2a]/90 backdrop-blur-md border-b border-white/8 shadow-xl' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c4a55a] to-[#e8c87a] flex items-center justify-center text-[#0d1b2a] font-black text-sm">L</span>
          <span className="text-white font-semibold text-sm hidden sm:block">Lisa's Placement</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map(({ label, href }) => (
            <a key={label} href={href} className="text-white/60 text-sm hover:text-[#c4a55a] transition-colors">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE}`}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c4a55a] text-[#0d1b2a] text-xs font-semibold hover:bg-[#e8c87a] transition-colors"
          >
            <Phone size={13} />
            {PHONE}
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/70 hover:text-white p-1"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#0d1b2a]/95 backdrop-blur-md border-b border-white/8"
          >
            <nav className="px-6 py-4 flex flex-col gap-4">
              {LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="text-white/70 text-sm hover:text-[#c4a55a] transition-colors"
                >
                  {label}
                </a>
              ))}
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#c4a55a] text-[#0d1b2a] text-sm font-semibold"
              >
                <Phone size={14} />
                Call {PHONE}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
