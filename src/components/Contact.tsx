'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const links = [
  { label: 'Email', value: 'nandankalaria@arizona.edu', href: 'mailto:nandankalaria@arizona.edu' },
  { label: 'LinkedIn', value: 'linkedin.com/in/nandan-kalaria', href: 'https://linkedin.com/in/nandan-kalaria' },
  { label: 'Website', value: 'nandankalaria.me', href: 'https://nandankalaria.me' },
  { label: 'Phone', value: '520-861-2060', href: 'tel:5208612060' },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const copyEmail = () => {
    navigator.clipboard.writeText('nandankalaria@arizona.edu')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="bg-[#F9F6F1] py-24 px-6">
      <div ref={ref} className="max-w-3xl mx-auto">
        <motion.p
          className="font-hand text-[#E8640A] text-lg mb-1"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
        >
          don&apos;t be a stranger
        </motion.p>
        <motion.h2
          className="font-display font-black text-[#111111] text-4xl md:text-5xl mb-2"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          Let&apos;s Connect
        </motion.h2>
        <motion.p
          className="text-gray-400 text-sm font-sans mb-12 max-w-md"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Whether it&apos;s a job opportunity, a product idea, or a good chai recommendation in the Bay. My inbox is always open.
        </motion.p>

        {/* Contact list */}
        <div className="space-y-1 mb-10">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center justify-between py-4 border-b border-gray-100 group hover:border-[#E8640A]/30 transition-colors"
            >
              <span className="text-xs font-sans text-gray-300 uppercase tracking-widest w-20">{link.label}</span>
              <span className="text-sm font-sans text-gray-600 group-hover:text-[#E8640A] transition-colors flex-1 text-left ml-6">
                {link.value}
              </span>
              <span className="text-gray-200 group-hover:text-[#E8640A] transition-colors text-sm">↗</span>
            </motion.a>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <button
            onClick={copyEmail}
            className="px-6 py-2.5 bg-[#111111] text-white text-sm font-semibold rounded-full hover:bg-[#333] transition-colors"
          >
            {copied ? '✓ Copied!' : 'Copy Email'}
          </button>
          <a
            href="https://linkedin.com/in/nandan-kalaria"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 border border-gray-200 text-gray-500 text-sm font-semibold rounded-full hover:border-gray-400 hover:text-[#111] transition-colors"
          >
            LinkedIn ↗
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
        >
          <p className="font-hand text-gray-300 text-base">
            Built with ☕ somewhere in the Bay Area
          </p>
          <p className="text-gray-200 text-xs font-sans">
            Vadodara · Tucson · Bay Area — NK © {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
