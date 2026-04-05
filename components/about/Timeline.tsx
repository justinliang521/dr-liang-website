'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

export function Timeline() {
  const t = useTranslations('about.timeline')

  const items = t.raw('items') as Array<{
    year: string
    title: string
    org: string
    desc: string
    highlight?: boolean
  }>

  return (
    <section className="section-pad bg-cream-100 dark:bg-forest-900">
      <div className="max-w-3xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold text-forest-600 dark:text-gold-400 mb-12"
        >
          {t('title')}
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-0 bottom-0 w-px bg-gradient-to-b from-gold-400/0 via-gold-400/60 to-gold-400/0" />

          <div className="space-y-8">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-10"
              >
                {/* Dot */}
                <div
                  className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 ${
                    item.highlight
                      ? 'bg-gold-400 border-gold-400 shadow-[0_0_12px_rgba(196,163,90,0.5)]'
                      : 'bg-cream-100 dark:bg-forest-900 border-forest-400 dark:border-forest-500'
                  }`}
                />

                <div className={`rounded-xl p-4 ${
                  item.highlight
                    ? 'bg-gold-400/10 border border-gold-400/30 dark:bg-gold-400/5'
                    : 'bg-white dark:bg-forest-800/60 border border-cream-200 dark:border-forest-700'
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                    <h3 className={`font-semibold text-sm md:text-base ${
                      item.highlight
                        ? 'text-gold-600 dark:text-gold-300'
                        : 'text-charcoal dark:text-cream-100'
                    }`}>
                      {item.title}
                    </h3>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full shrink-0 ${
                      item.highlight
                        ? 'bg-gold-400/20 text-gold-600 dark:text-gold-300'
                        : 'bg-cream-200 dark:bg-forest-700 text-charcoal/60 dark:text-cream-300/60'
                    }`}>
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs text-forest-500 dark:text-forest-300 font-medium mb-1">
                    {item.org}
                  </p>
                  <p className="text-sm text-charcoal/65 dark:text-cream-200/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
