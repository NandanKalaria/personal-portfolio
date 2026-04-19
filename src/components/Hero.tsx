'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { LakshmiVilasPalace, SaguaroCactus, GoldenGateBridge } from './LandmarkIcons'

/* Kite — thin line art */
const KiteOutline = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 130" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <polygon points="50,4 96,50 50,96 4,50" />
    <line x1="50" y1="4" x2="50" y2="96" strokeWidth="0.8" />
    <line x1="4" y1="50" x2="96" y2="50" strokeWidth="0.8" />
    <path d="M50,96 Q44,110 50,122 Q56,110 50,100" />
  </svg>
)

const cities = [
  { Icon: LakshmiVilasPalace, name: 'Vadodara', sub: 'Gujarat, India', color: '#E8640A' },
  { Icon: SaguaroCactus, name: 'Tucson', sub: 'Arizona, USA', color: '#92400E' },
  { Icon: GoldenGateBridge, name: 'Bay Area', sub: 'California, USA', color: '#1D4ED8' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-white flex items-center overflow-hidden px-6">

      {/* Floating kite line art — top right background */}
      <motion.div
        className="absolute top-20 right-[42%] md:right-[38%] text-[#E8640A] w-10 h-12 opacity-15"
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <KiteOutline className="w-full h-full" />
      </motion.div>
      <motion.div
        className="absolute top-36 right-[46%] md:right-[41%] text-[#E8640A] w-6 h-8 opacity-10"
        animate={{ y: [0, -7, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        <KiteOutline className="w-full h-full" />
      </motion.div>

      {/* Dot grid — top-left */}
      <div className="absolute top-0 left-0 w-56 h-56 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full">
          <defs>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#111111" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* ── Two-column layout on large screens ── */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-24 pb-16 flex items-center gap-0 lg:gap-16">

        {/* Left: Text content */}
        <div className="flex-1 min-w-0">
          <motion.p
            className="font-hand text-[#E8640A] text-xl md:text-2xl mb-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hey there, I&apos;m
          </motion.p>

          <motion.h1
            className="font-display font-black text-[#111111] leading-[0.92] tracking-tight"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem]">Nandan</span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] text-[#E8640A]">Kalaria.</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-gray-400 text-base font-sans max-w-sm leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            BSA & Product Manager. Bridging technology and people.
            <br />
            <span className="font-hand text-gray-300 text-xl">From Vadodara to the Valley.</span>
          </motion.p>

          {/* City row */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            {cities.map((city, i) => (
              <div key={city.name} className="flex items-center">
                <div className="flex items-center gap-2.5">
                  <div style={{ color: city.color }} className="w-9 h-6 shrink-0 opacity-80">
                    <city.Icon className="w-full h-full" />
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-sm text-[#111111]">{city.name}</p>
                    <p className="font-sans text-xs text-gray-400">{city.sub}</p>
                  </div>
                </div>
                {i < cities.length - 1 && (
                  <div className="hidden sm:block mx-5 text-gray-200 text-sm tracking-widest">· · ·</div>
                )}
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <a
              href="#journey"
              className="px-6 py-2.5 bg-[#111111] text-white text-sm font-semibold rounded-full hover:bg-[#333] transition-colors"
            >
              See my journey ↓
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-full hover:border-gray-400 hover:text-[#111] transition-colors"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Right: Hero photo (desktop only) */}
        <motion.div
          className="hidden lg:block shrink-0 relative"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Accent block behind the photo */}
          <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl bg-[#E8640A]/8 -z-10" />
          <div className="relative w-72 xl:w-80 aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/hero.jpg"
              alt="Nandan Kalaria at the Golden Gate Bridge"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 1280px) 288px, 320px"
            />
          </div>
          {/* Floating label */}
          <motion.div
            className="absolute -bottom-3 left-4 bg-white border border-gray-100 rounded-full px-4 py-1.5 shadow-sm flex items-center gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <span className="w-2 h-2 rounded-full bg-[#E8640A] animate-pulse" />
            <span className="text-xs font-sans font-medium text-gray-500">Bay Area, CA</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100" />
    </section>
  )
}
