'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillGroups = [
  {
    category: 'Business Analysis',
    skills: ['Requirements Gathering', 'Process Mapping', 'Data Analysis', 'UAT', 'Experimentation', 'User Stories', 'BRD / PRD'],
  },
  {
    category: 'Product Management',
    skills: ['Product Strategy', 'Roadmapping', 'Product Lifecycle', 'A/B Testing', 'Wireframing', 'Stakeholder Management', 'Feature Prioritization'],
  },
  {
    category: 'Project Management',
    skills: ['Agile / Scrum', 'SDLC', 'Sprint Planning', 'Cross-functional Leadership', 'Risk Management'],
  },
  {
    category: 'Tools',
    skills: ['Figma', 'JIRA', 'Tableau', 'Databricks', 'Miro', 'Lucidchart', 'AWS', 'Excel', 'Microsoft Project'],
  },
  {
    category: 'Programming & Dev',
    skills: ['SQL', 'Python', 'MongoDB', 'REST APIs', 'Systems Design', 'GenAI / LangChain', 'ML', 'AWS Lambda'],
  },
]

export default function Skills() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="skills" className="bg-[#F9F6F1] py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={titleRef} className="mb-12">
          <motion.p
            className="font-hand text-[#E8640A] text-lg mb-1"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
          >
            what&apos;s in the bag
          </motion.p>
          <motion.h2
            className="font-display font-black text-[#111111] text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            In My Arsenal
          </motion.h2>
          <motion.p
            className="text-gray-400 mt-2 text-sm font-sans"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
          >
            Packed across 3 countries, 2 degrees, and way too many Figma boards.
          </motion.p>
        </div>

        <div className="space-y-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-8"
            >
              <p className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-widest sm:w-36 shrink-0 pt-1">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    className="text-xs px-3 py-1.5 bg-white border border-gray-100 text-gray-600 rounded-full font-sans hover:border-[#E8640A]/30 hover:text-[#E8640A] transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.3, delay: i * 0.06 + si * 0.04 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats row */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {[
            { label: 'Years Experience', value: '4+' },
            { label: 'REST APIs Built', value: '30+' },
            { label: 'Cost Savings', value: '$4M+' },
            { label: 'Cups of Chai', value: '∞' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center py-5 border border-gray-100 rounded-xl bg-white"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
            >
              <p className="font-display font-black text-2xl text-[#E8640A]">{stat.value}</p>
              <p className="text-gray-400 text-xs font-sans mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
