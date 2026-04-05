'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ── Light Rays ──────────────────────────────────────────────── */
const rays = [
  { left: '8%',  w: 80,  h: '65%', delay: 0,    dur: 7 },
  { left: '20%', w: 50,  h: '50%', delay: 1.2,  dur: 6 },
  { left: '33%', w: 120, h: '75%', delay: 0.4,  dur: 8 },
  { left: '48%', w: 60,  h: '55%', delay: 2,    dur: 7.5 },
  { left: '62%', w: 100, h: '70%', delay: 0.8,  dur: 6.5 },
  { left: '75%', w: 40,  h: '45%', delay: 1.6,  dur: 9 },
  { left: '88%', w: 70,  h: '60%', delay: 0.3,  dur: 7 },
]

function LightRays() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {rays.map((r, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 rounded-t-full"
          style={{
            left: r.left,
            width: r.w,
            height: r.h,
            marginLeft: -r.w / 2,
            background:
              'linear-gradient(to top, transparent 0%, rgba(196,163,90,0.18) 30%, rgba(255,248,220,0.08) 60%, transparent 100%)',
            transformOrigin: 'bottom center',
          }}
          animate={{
            opacity: [0.1, 0.5, 0.1],
            scaleX: [0.8, 1.3, 0.8],
            rotate: [-3 + i * 0.5, 3 - i * 0.5, -3 + i * 0.5],
          }}
          transition={{
            duration: r.dur,
            delay: r.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* Floor glow */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(196,163,90,0.12) 0%, transparent 70%)',
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/* ── Leaf Decoration ─────────────────────────────────────────── */
function LeafDecor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" className={className}>
      <path
        d="M60 5C60 5 5 35 5 90C5 124.3 30.7 152 60 152C89.3 152 115 124.3 115 90C115 35 60 5 60 5Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path
        d="M60 5L60 100"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.2"
      />
      <path d="M60 40 Q80 55 95 45" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.15" />
      <path d="M60 60 Q40 75 25 65" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.15" />
      <path d="M60 80 Q75 90 88 82" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.12" />
    </svg>
  )
}

/* ── Badge ───────────────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

/* ── Hero ────────────────────────────────────────────────────── */
export function Hero() {
  const t = useTranslations('home.hero')
  const locale = useLocale()
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y    = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opac = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-700 via-forest-600 to-forest-500 dark:from-forest-900 dark:via-forest-800 dark:to-forest-700" />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'300\' height=\'300\' filter=\'url(%23n)\' opacity=\'0.15\'/%3E%3C/svg%3E")',
        }}
      />

      {/* Light rays */}
      <LightRays />

      {/* Leaf decorations */}
      <LeafDecor className="absolute -left-8 top-1/4 w-32 text-gold-400 rotate-12" />
      <LeafDecor className="absolute -right-6 top-1/3 w-24 text-cream-100 -rotate-12 scale-x-[-1]" />
      <LeafDecor className="absolute left-1/4 bottom-10 w-20 text-gold-300 rotate-45 opacity-50" />

      {/* Content */}
      <motion.div
        style={{ y, opacity: opac }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-sm font-medium backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            {t('badge')}
          </motion.span>

          {/* Main tagline */}
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight">
            <span className="block text-gold-gradient bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text text-transparent">
              {t('tagline')}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-2xl md:text-3xl text-cream-100/90 font-light tracking-wide">
            {t('subtitle')}
          </motion.p>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className="w-12 h-px bg-gold-400/50" />
            <div className="w-2 h-2 rounded-full bg-gold-400/70" />
            <div className="w-12 h-px bg-gold-400/50" />
          </motion.div>

          {/* Description */}
          <motion.p variants={itemVariants} className="max-w-2xl text-cream-100/75 text-base md:text-lg leading-relaxed font-light">
            {t('description')}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mt-2">
            <Link
              href={`/${locale}/clinics`}
              className="px-7 py-3.5 bg-gold-400 hover:bg-gold-300 text-forest-900 font-semibold rounded-full transition-all duration-200 shadow-lg hover:shadow-gold-400/30 hover:-translate-y-0.5"
            >
              {t('ctaClinic')}
            </Link>
            <Link
              href={`/${locale}/about`}
              className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full border border-white/25 hover:border-white/40 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              {t('ctaBook')}
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-xs tracking-widest uppercase"
      >
        <span className="font-sans">{t('scroll')}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
