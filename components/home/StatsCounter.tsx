'use client'

import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (ts: number) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])

  return count
}

function StatCard({
  value,
  label,
  suffix,
  delay,
  started,
}: {
  value: number
  label: string
  suffix: string
  delay: number
  started: boolean
}) {
  const count = useCountUp(value, 2200, started)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-1"
    >
      <div className="text-5xl md:text-6xl font-black text-forest-600 dark:text-gold-400 tabular-nums leading-none">
        {count}
        <span className="text-2xl md:text-3xl text-gold-500 dark:text-gold-300 ml-1">{suffix}</span>
      </div>
      <div className="text-sm md:text-base text-charcoal/60 dark:text-cream-200/60 font-medium text-center">
        {label}
      </div>
    </motion.div>
  )
}

export function StatsCounter() {
  const t = useTranslations('home.stats')
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { value: 17, suffix: '+', label: t('years'), delay: 0 },
    { value: 2,  suffix: '',  label: t('clinics'), delay: 0.1 },
    { value: 1,  suffix: '',  label: t('book'), delay: 0.2 },
  ]

  return (
    <section className="py-16 bg-white dark:bg-forest-800/50">
      <div ref={ref} className="max-w-4xl mx-auto px-4">
        {/* Decorative top line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mb-12"
        />

        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} started={inView} />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mt-12"
        />
      </div>
    </section>
  )
}
