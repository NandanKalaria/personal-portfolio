'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const jobs = [
  {
    company: 'Intuit',
    role: 'Business Systems Analyst Intern',
    period: 'May 2024 – Aug 2024',
    location: 'Tucson, AZ',
    locationColor: '#92400E',
    dotColor: '#92400E',
    icon: '💸',
    bullets: [
      'Spearheaded GenAI initiatives to streamline E2E workflow for expert call prep and escalations, projecting $4M+ in cost savings.',
      'Led 20+ discovery sessions for process mapping and systems analysis.',
      'Analyzed 40+ escalations and 75 call transcripts, translating insights into a BRD for an AI-driven automated solution.',
      'Championed requirements for the PM team across cross-functional stakeholders for VEP Intuit Assist.',
    ],
  },
  {
    company: 'Jeavio',
    role: 'Product Manager',
    period: 'Apr 2022 – Jul 2023',
    location: 'Vadodara, India',
    locationColor: '#E8640A',
    dotColor: '#E8640A',
    icon: '🚀',
    bullets: [
      'Launched MVP in 4 months with a comprehensive product roadmap for a SaaS platform.',
      'Increased feature adoption by 40% and DAU by 25% through personalization and gamification.',
      'Achieved 95% onboarding conversion via A/B testing informed by user research.',
      'On-time delivery of 5 major product releases through stakeholder alignment and timeline negotiation.',
      'Improved CSAT to 70% within 3 months using user personas and market research.',
    ],
  },
  {
    company: 'Jeavio',
    role: 'Software Engineer',
    period: 'May 2020 – Mar 2022',
    location: 'Vadodara, India',
    locationColor: '#E8640A',
    dotColor: '#E8640A',
    icon: '⚙️',
    bullets: [
      'Extended average session time to 25 min by leading development of a content recommendation engine.',
      'Built AWS Lambda ETL pipeline migrating 10,000+ user records across MySQL databases.',
      'Integrated 3 client platforms via REST APIs, contributing $450K in annual revenue.',
      'Improved NPS by 6 points in one quarter through intuitive workflow redesigns.',
      'Developed 30+ REST APIs with documentation and 90% code coverage.',
    ],
  },
]

function JobCard({ job, index, total }: { job: typeof jobs[0]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-5"
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center pt-1 shrink-0">
        {/* Animated dot */}
        <motion.div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm border bg-white z-10"
          style={{ borderColor: job.dotColor + '40' }}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 280, damping: 18, delay: index * 0.1 + 0.1 }}
        >
          {job.icon}
        </motion.div>
        {/* Animated line */}
        {index < total - 1 && (
          <motion.div
            className="w-px mt-2"
            style={{ backgroundColor: job.dotColor + '25', minHeight: '32px' }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.3, ease: 'easeInOut' }}
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display font-bold text-[#111111] text-lg">{job.company}</h3>
              <span
                className="text-[10px] font-sans tracking-wider px-2 py-0.5 rounded"
                style={{ color: job.locationColor, backgroundColor: job.locationColor + '12' }}
              >
                📍 {job.location}
              </span>
            </div>
            <p className="text-gray-500 text-sm font-sans mt-0.5">{job.role}</p>
          </div>
          <p className="text-gray-300 text-xs font-sans whitespace-nowrap shrink-0">{job.period}</p>
        </div>

        <ul className="space-y-1.5">
          {job.bullets.map((b, i) => (
            <motion.li
              key={i}
              className="flex gap-2 text-sm text-gray-500 font-sans leading-relaxed"
              initial={{ opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 + 0.2 + i * 0.04 }}
            >
              <span className="text-[#E8640A] shrink-0 mt-0.5 text-xs">▸</span>
              {b}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="experience" className="bg-white py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div ref={titleRef} className="mb-14">
          <motion.p
            className="font-hand text-[#E8640A] text-lg mb-1"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
          >
            the paper trail
          </motion.p>
          <motion.h2
            className="font-display font-black text-[#111111] text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Work Chronicles
          </motion.h2>
        </div>

        <div>
          {jobs.map((job, i) => (
            <JobCard key={`${job.company}-${i}`} job={job} index={i} total={jobs.length} />
          ))}
        </div>

        {/* Education */}
        <motion.div
          className="border-t border-gray-100 pt-10 mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-hand text-[#E8640A] text-lg mb-5">education</p>
          <div className="space-y-5">
            {[
              {
                school: 'University of Arizona',
                degree: 'MBA + MS in Management Information Systems',
                period: 'Aug 2023 – May 2025',
                location: 'Tucson, AZ',
                locationColor: '#92400E',
              },
              {
                school: 'Gujarat Technological University',
                degree: 'B.E. in Computer Engineering',
                period: 'Aug 2016 – May 2020',
                location: 'Vadodara, India',
                locationColor: '#E8640A',
              },
            ].map((edu, i) => (
              <motion.div
                key={edu.school}
                className="flex flex-col sm:flex-row sm:justify-between gap-1"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div>
                  <p className="font-sans font-semibold text-[#111111] text-sm">{edu.school}</p>
                  <p className="text-gray-400 text-xs font-sans mt-0.5">{edu.degree}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-gray-300 text-xs font-sans">{edu.period}</p>
                  <p className="text-xs font-sans mt-0.5" style={{ color: edu.locationColor }}>
                    📍 {edu.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
