'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { LakshmiVilasPalace, SaguaroCactus, GoldenGateBridge } from './LandmarkIcons'

const chapters = [
  {
    id: 'vadodara',
    Icon: LakshmiVilasPalace,
    place: 'Vadodara',
    subtitle: 'Gujarat, India',
    years: '1999 – 2023',
    tag: 'Born & Raised',
    accent: '#E8640A',
    story:
      "Grew up in the City of Baroda, where Uttarayan kites paint the January sky and the grand Lakshmi Vilas Palace watches over centuries of history. The garba nights of Navratri, the chaos of the old city bazaars. It shaped how I think about people, culture, and connection.",
    highlights: ['Lakshmi Vilas Palace', 'Uttarayan Kite Festival', 'Navratri Garba', 'GTU, B.E. Computer Engineering'],
    quirk: '"Arey yaar" is still my crisis response',
  },
  {
    id: 'tucson',
    Icon: SaguaroCactus,
    place: 'Tucson',
    subtitle: 'Arizona, USA',
    years: '2023 – 2025',
    tag: 'Grad School',
    accent: '#92400E',
    story:
      "The Sonoran Desert gave me space to think big. At the University of Arizona, I combined an MBA with an MS in MIS, learning to bridge tech and strategy against a backdrop of saguaro sunsets and 300 days of sunshine. Bear Down!",
    highlights: ['U of A, MBA + MS MIS', 'Saguaro National Park', 'Intuit Internship', 'Desert sunsets'],
    quirk: 'I can now identify 4 cactus species by sight',
  },
  {
    id: 'bayarea',
    Icon: GoldenGateBridge,
    place: 'Bay Area',
    subtitle: 'California, USA',
    years: '2025 – Present',
    tag: 'Silicon Valley',
    accent: '#C0472A',
    story:
      "Silicon Valley, where everyone has a startup idea at brunch. Building at Intuit, bridging complex systems and human needs. Same curiosity that flew kites on Baroda rooftops, just with better Wi-Fi and an obscene amount of boba.",
    highlights: ['Intuit BSA', 'Golden Gate Bridge', 'Tech culture', 'Boba every corner'],
    quirk: 'Still adjusting to 60°F being called "cold"',
  },
]

/* ── Animated dashed travel path between cities ── */
function TravelPath({ inView }: { inView: boolean }) {
  return (
    <div className="hidden md:block relative h-10 mb-10 -mt-4">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 40"
        preserveAspectRatio="none"
      >
        {/* City dots */}
        {([100, 300, 500] as const).map((cx, i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={20}
            r={4}
            fill="none"
            stroke={['#E8640A', '#92400E', '#C0472A'][i]}
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2 + i * 0.55, type: 'spring', stiffness: 250, damping: 14 }}
          />
        ))}
        {/* Dashed path from city 1 → 2 */}
        <motion.line
          x1={104} y1={20} x2={296} y2={20}
          stroke="#E8640A"
          strokeWidth="1"
          strokeDasharray="5 7"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.5, ease: 'easeInOut' }}
        />
        {/* Dashed path from city 2 → 3 */}
        <motion.line
          x1={304} y1={20} x2={496} y2={20}
          stroke="#92400E"
          strokeWidth="1"
          strokeDasharray="5 7"
          strokeOpacity="0.4"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.1, delay: 1.05, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  )
}

function ChapterCard({ chapter, index }: { chapter: typeof chapters[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { Icon } = chapter

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative border border-gray-100 rounded-xl p-6 bg-white hover:shadow-sm transition-shadow duration-300 overflow-hidden"
      style={{ borderTopColor: chapter.accent, borderTopWidth: '3px' }}
    >
      {/* Background watermark illustration */}
      <div
        className="absolute -bottom-4 -right-4 w-32 h-24 pointer-events-none select-none"
        style={{ color: chapter.accent, opacity: 0.045 }}
        aria-hidden
      >
        <Icon className="w-full h-full" />
      </div>

      {/* Animated top border grows in */}
      <motion.div
        className="absolute top-0 left-0 h-[3px] rounded-t-xl"
        style={{ backgroundColor: chapter.accent }}
        initial={{ width: '0%' }}
        animate={inView ? { width: '100%' } : {}}
        transition={{ duration: 0.7, delay: index * 0.12 + 0.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.div
            style={{ color: chapter.accent }}
            className="w-10 h-7 shrink-0"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.12 + 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Icon className="w-full h-full" />
          </motion.div>
          <div>
            <h3 className="font-display font-bold text-[#111111] text-xl">{chapter.place}</h3>
            <p className="text-gray-400 text-xs font-sans mt-0.5">{chapter.subtitle}</p>
          </div>
        </div>
        <span
          className="text-[10px] font-sans tracking-widest uppercase px-2 py-0.5 rounded shrink-0"
          style={{ color: chapter.accent, backgroundColor: chapter.accent + '12' }}
        >
          {chapter.tag}
        </span>
      </div>

      <p className="text-xs text-gray-300 font-sans mb-3 tracking-wide">{chapter.years}</p>
      <p className="text-gray-600 text-sm leading-relaxed font-sans mb-4">{chapter.story}</p>

      {/* Highlights */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {chapter.highlights.map((h, i) => (
          <motion.span
            key={h}
            className="text-xs px-2.5 py-1 bg-gray-50 text-gray-500 rounded-full font-sans border border-gray-100"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.12 + 0.35 + i * 0.06 }}
          >
            {h}
          </motion.span>
        ))}
      </div>

      <p className="font-hand text-gray-500 text-base border-t border-gray-50 pt-3">
        {chapter.quirk}
      </p>
    </motion.div>
  )
}

export default function Journey() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="journey" className="relative bg-[#F9F6F1] py-24 px-6 overflow-hidden">
      {/* Faint Palace watermark — bottom right of section */}
      <div
        className="absolute -right-8 bottom-6 w-72 h-44 pointer-events-none hidden md:block"
        style={{ color: '#E8640A', opacity: 0.035 }}
        aria-hidden
      >
        <LakshmiVilasPalace className="w-full h-full" />
      </div>
      {/* Faint Bridge watermark — bottom left of section */}
      <div
        className="absolute -left-8 top-1/2 -translate-y-1/2 w-48 h-24 pointer-events-none hidden lg:block"
        style={{ opacity: 0.03 }}
        aria-hidden
      >
        <GoldenGateBridge className="w-full h-full" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div ref={titleRef} className="mb-6">
          <motion.p
            className="font-hand text-[#E8640A] text-lg mb-1"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
          >
            chapter by chapter
          </motion.p>
          <motion.h2
            className="font-display font-black text-[#111111] text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            The Grand Tour
          </motion.h2>
          <motion.p
            className="text-gray-400 mt-3 text-sm font-sans"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
          >
            Three cities. Three chapters. One very interesting passport.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {chapters.map((chapter, i) => (
            <ChapterCard key={chapter.id} chapter={chapter} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
