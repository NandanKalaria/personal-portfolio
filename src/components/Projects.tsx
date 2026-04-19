'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    title: 'New York Housing Market Analysis',
    tag: 'Data Analysis',
    accent: '#1D4ED8',
    description:
      'Designed a star schema data warehouse in SQL Server for 5,000+ NYC housing records. Built EDA dashboards using statistical methods to uncover key market trends for stakeholders.',
    techStack: ['SQL Server', 'Python', 'Tableau', 'EDA', 'Star Schema'],
    quirk: 'NYC apartments are wild. The data confirmed it.',
  },
  {
    title: 'Spotify Concerts: Product Pitch',
    tag: 'Product Strategy',
    accent: '#059669',
    description:
      'Pitched a virtual concerts feature for Spotify, projecting $3B revenue uplift over 2 years with a tiered pricing model and phased launch plan grounded in competitive market research.',
    techStack: ['Product Strategy', 'Market Research', 'PRD', 'Financial Modeling'],
    quirk: 'Spent way too long in the Spotify app for "research"',
  },
]

export default function Projects() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="projects" className="bg-white py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="mb-12">
          <motion.p
            className="font-hand text-[#E8640A] text-lg mb-1"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
          >
            things built along the way
          </motion.p>
          <motion.h2
            className="font-display font-black text-[#111111] text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Side Quests 🎮
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="border border-gray-100 rounded-xl p-6 bg-white hover:shadow-sm transition-shadow"
              style={{ borderTopColor: project.accent, borderTopWidth: '3px' }}
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-[10px] font-sans tracking-wider px-2 py-0.5 rounded"
                  style={{ color: project.accent, backgroundColor: project.accent + '12' }}
                >
                  {project.tag}
                </span>
              </div>

              <h3 className="font-display font-bold text-[#111111] text-lg leading-snug mb-3">
                {project.title}
              </h3>

              <p className="text-gray-500 text-sm font-sans leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.techStack.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 bg-gray-50 border border-gray-100 text-gray-400 rounded-full font-sans">
                    {t}
                  </span>
                ))}
              </div>

              <p className="font-hand text-gray-500 text-base border-t border-gray-50 pt-3">
                {project.quirk}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
