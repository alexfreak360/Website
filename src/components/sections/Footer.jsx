import { Phone, MapPin, Heart } from 'lucide-react'

const PHONE = '480-268-4579'

export function Footer() {
  return (
    <footer className="bg-[#081015] border-t border-white/8 py-14 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#c4a55a] to-[#e8c87a] flex items-center justify-center text-[#0d1b2a] font-black text-sm">L</span>
            <span className="text-white font-semibold">Lisa's Placement</span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            Compassionate senior living placement guidance — always free for seniors and families across Arizona.
          </p>
        </div>

        <div>
          <h4 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4">Services</h4>
          <ul className="space-y-2 text-white/40 text-sm">
            {['Independent Living', 'Assisted Living', 'Memory Care', 'Retirement Communities', 'Respite Stays'].map((s) => (
              <li key={s}><a href="#services" className="hover:text-[#c4a55a] transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4">Contact</h4>
          <div className="space-y-3">
            <a href={`tel:${PHONE}`} className="flex items-center gap-3 text-white/40 text-sm hover:text-[#c4a55a] transition-colors">
              <Phone size={14} className="text-[#c4a55a]" />
              {PHONE}
            </a>
            <div className="flex items-center gap-3 text-white/40 text-sm">
              <MapPin size={14} className="text-[#c4a55a]" />
              Serving All of Arizona
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs">
        <p>© {new Date().getFullYear()} Lisa's Placement. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart size={11} className="text-[#c4a55a] fill-[#c4a55a]" /> in Arizona
        </p>
      </div>
    </footer>
  )
}
