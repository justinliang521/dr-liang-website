'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

const CheckIcon = () => (
  <svg className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
)

export function Credentials() {
  const t = useTranslations('about.credentials')
  const items = t.raw('items') as string[]

  return (
    <section className="py-16 bg-forest-600 dark:bg-forest-800 text-white relative overflow-hidden">
      {/* Background leaf */}
      <svg
        viewBox="0 0 200 200"
        className="absolute right-0 top-0 w-80 h-80 text-forest-500 opacity-20 pointer-events-none"
        fill="currentColor"
      >
        <path d="M100 5C100 5 20 40 20 110C20 153.2 56.7 185 100 185C143.3 185 180 153.2 180 110C180 40 100 5 100 5Z" />
      </svg>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-300 text-xs uppercase tracking-widest font-sans mb-3">Credentials</p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">{t('title')}</h2>
            <div className="mt-4 w-12 h-0.5 bg-gold-400" />
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {items.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="flex items-start gap-3 text-sm text-white/85 leading-relaxed"
              >
                <CheckIcon />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
