'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'framer-motion'

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function QuickIntro() {
  const t = useTranslations('home.intro')
  const tf = useTranslations('home.featured')
  const locale = useLocale()

  return (
    <>
      {/* Intro section */}
      <section className="section-pad bg-cream-100 dark:bg-forest-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div className="space-y-6">
              <RevealSection>
                <h2 className="text-3xl md:text-4xl font-bold text-forest-600 dark:text-gold-400 leading-tight">
                  {t('title')}
                </h2>
              </RevealSection>
              <RevealSection delay={0.1}>
                <p className="text-charcoal/75 dark:text-cream-200/70 leading-relaxed text-base md:text-lg">
                  {t('p1')}
                </p>
              </RevealSection>
              <RevealSection delay={0.2}>
                <p className="text-charcoal/75 dark:text-cream-200/70 leading-relaxed text-base md:text-lg">
                  {t('p2')}
                </p>
              </RevealSection>
              <RevealSection delay={0.3}>
                <Link
                  href={`/${locale}/about`}
                  className="inline-flex items-center gap-2 text-forest-600 dark:text-gold-400 font-semibold hover:gap-3 transition-all duration-200 group"
                >
                  {t('learnMore')}
                  <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </RevealSection>
            </div>

            {/* Doctor photo card */}
            <RevealSection delay={0.15}>
              <div className="relative">
                {/* Photo */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: '3/4' }}>
                  <Image
                    src="/images/dr-liang.jpg"
                    alt="梁智凱醫師 Dr. Liang Chih-Kai"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={100}
                    unoptimized
                    priority
                  />
                  {/* Overlay badge at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest-900/90 to-transparent px-6 py-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gold-300 border border-gold-400/40 bg-gold-400/15 px-2.5 py-0.5 rounded-full font-medium">
                        2009 商周百大良醫
                      </span>
                    </div>
                    <p className="text-2xl font-black text-gold-300">梁智凱 醫師</p>
                    <p className="text-white/70 text-sm">Dr. Liang Chih-Kai · 眼科專科醫師</p>
                  </div>
                </div>
                {/* Gold accent border */}
                <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-gold-400/40 rounded-2xl -z-10" />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Featured philosophy banner */}
      <section className="py-16 bg-gradient-to-r from-forest-700 to-forest-600 dark:from-forest-900 dark:to-forest-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <RevealSection>
            <div className="space-y-5">
              <p className="text-gold-300 text-sm uppercase tracking-widest font-sans font-medium">
                {tf('title')}
              </p>
              <blockquote className="text-white text-xl md:text-2xl font-light leading-relaxed">
                &ldquo;{tf('body')}&rdquo;
              </blockquote>
              <Link
                href={`/${locale}/expertise`}
                className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 font-medium transition-colors"
              >
                {tf('link')}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  )
}
