'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

const outreachIconMap: Record<string, React.ReactNode> = {
  camp: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  theater: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  video: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125v-14.25A1.125 1.125 0 013.375 3h17.25c.621 0 1.125.504 1.125 1.125v14.25M8.25 19.5h7.5" />
    </svg>
  ),
  school: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  ),
}

export function Publications() {
  const t = useTranslations('publications')
  const topics = t.raw('book.topics') as string[]
  const mediaItems = t.raw('media.items') as Array<{ outlet: string; title: string; desc: string }>
  const outreachItems = t.raw('outreach.items') as Array<{ icon: string; title: string; desc: string }>

  return (
    <>
      {/* Book section */}
      <section className="section-pad bg-cream-100 dark:bg-forest-900">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            {/* Book visual */}
            <div className="flex justify-center">
              <div className="relative">
                {/* Book spine shadow */}
                <div className="absolute -left-2 inset-y-2 w-4 bg-forest-800 rounded-l-sm z-10" />
                {/* Book cover with real image */}
                <div className="relative w-52 md:w-64 rounded-r-lg shadow-2xl overflow-hidden" style={{ aspectRatio: '2/3' }}>
                  <Image
                    src="/images/book-cover.jpg"
                    alt="救救孩子的惡視力 — 梁智凱醫師著"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 208px, 256px"
                    quality={100}
                    unoptimized
                  />
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-r-lg shadow-[0_20px_60px_rgba(45,95,60,0.4)] -z-10" />
              </div>
            </div>

            {/* Book info */}
            <div className="space-y-5">
              <div>
                <p className="text-gold-500 text-xs uppercase tracking-widest font-sans mb-2">Published Work</p>
                <h2 className="text-3xl md:text-4xl font-black text-forest-700 dark:text-cream-100 leading-tight">
                  {t('book.title')}
                </h2>
                <p className="text-charcoal/50 dark:text-cream-300/50 text-sm mt-1">{t('book.subtitle')} · {t('book.publisher')}</p>
              </div>
              <p className="text-charcoal/75 dark:text-cream-200/70 leading-relaxed">
                {t('book.desc')}
              </p>
              <div className="space-y-2">
                <p className="text-xs text-charcoal/50 dark:text-cream-300/50 uppercase tracking-widest font-sans">Topics Covered</p>
                <ul className="space-y-1.5">
                  {topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70 dark:text-cream-200/65">
                      <svg className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Media section */}
      <section className="py-16 bg-white dark:bg-forest-800/40">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-gold-500 text-xs uppercase tracking-widest font-sans mb-2">Media</p>
            <h2 className="text-2xl md:text-3xl font-bold text-forest-700 dark:text-cream-100">{t('media.title')}</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {mediaItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-cream-100 dark:bg-forest-800 rounded-2xl p-5 border border-cream-200 dark:border-forest-700 space-y-2.5"
              >
                <span className="text-xs text-gold-500 dark:text-gold-300 font-semibold font-sans uppercase tracking-wider">
                  {item.outlet}
                </span>
                <h3 className="font-semibold text-forest-700 dark:text-cream-100 text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-charcoal/65 dark:text-cream-200/60 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community outreach */}
      <section className="py-16 bg-gradient-to-b from-cream-200 to-cream-100 dark:from-forest-800/60 dark:to-forest-900">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-gold-500 text-xs uppercase tracking-widest font-sans mb-2">Community</p>
            <h2 className="text-2xl md:text-3xl font-bold text-forest-700 dark:text-cream-100">{t('outreach.title')}</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {outreachItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 bg-white dark:bg-forest-800 rounded-2xl p-5 border border-cream-200 dark:border-forest-700 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-50 dark:bg-forest-700 flex items-center justify-center text-forest-600 dark:text-gold-400 shrink-0">
                  {outreachIconMap[item.icon]}
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-forest-700 dark:text-cream-100 text-sm md:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-charcoal/65 dark:text-cream-200/60 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
