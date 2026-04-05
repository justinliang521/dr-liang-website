'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

type ClinicKey = 'clinic1' | 'clinic2'

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}

function MapEmbed({ query }: { query: string }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed&hl=zh-TW&z=16`
  return (
    <div className="relative rounded-xl overflow-hidden bg-cream-200 dark:bg-forest-800" style={{ height: 220 }}>
      <iframe
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={query}
      />
    </div>
  )
}

function ClinicCard({ clinicKey }: { clinicKey: ClinicKey }) {
  const t = useTranslations(`clinics.${clinicKey}`)
  const tC = useTranslations('clinics')

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white dark:bg-forest-800 rounded-3xl overflow-hidden border border-cream-200 dark:border-forest-700 shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      {/* Header */}
      <div className="bg-forest-600 dark:bg-forest-700 p-6 text-white relative overflow-hidden">
        <svg
          viewBox="0 0 200 200"
          className="absolute -right-6 -top-6 w-32 h-32 text-forest-500 opacity-30"
          fill="currentColor"
        >
          <path d="M100 5C100 5 20 40 20 110C20 153.2 56.7 185 100 185C143.3 185 180 153.2 180 110C180 40 100 5 100 5Z" />
        </svg>
        <div className="relative z-10">
          <span className="text-xs text-gold-300 border border-gold-400/40 bg-gold-400/15 px-2.5 py-1 rounded-full font-medium">
            {t('tag')}
          </span>
          <h2 className="text-xl md:text-2xl font-bold mt-3">{t('name')}</h2>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-5">
        {/* Info rows */}
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 text-sm">
            <LocationIcon />
            <div>
              <div className="text-xs text-charcoal/50 dark:text-cream-300/50 mb-0.5">{tC('addressLabel')}</div>
              <div className="text-charcoal dark:text-cream-100">{t('address')}</div>
              <div className="text-xs text-charcoal/50 dark:text-cream-300/50 mt-0.5">{t('landmark')}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <PhoneIcon />
            <div>
              <div className="text-xs text-charcoal/50 dark:text-cream-300/50 mb-0.5">{tC('phoneLabel')}</div>
              <div className="text-charcoal dark:text-cream-100 font-medium">{t('phone')}</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-sm">
            <ClockIcon />
            <div>
              <div className="text-xs text-charcoal/50 dark:text-cream-300/50 mb-0.5">{tC('hoursLabel')}</div>
              <div className="text-charcoal dark:text-cream-100 text-xs leading-relaxed">{t('hours')}</div>
            </div>
          </div>
        </div>

        {/* Focus & design */}
        <div className="bg-forest-50 dark:bg-forest-700/50 rounded-xl p-4 space-y-2">
          <p className="text-sm text-forest-700 dark:text-forest-200 font-medium">{t('focus')}</p>
          <p className="text-xs text-charcoal/60 dark:text-cream-200/55 leading-relaxed">{t('design')}</p>
        </div>

        {/* Map */}
        <MapEmbed query={t('mapQuery')} />

        {/* CTA buttons */}
        <div className="flex gap-3">
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(t('mapQuery'))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 rounded-xl border border-forest-300 dark:border-forest-500 text-forest-600 dark:text-forest-300 text-sm font-medium text-center hover:bg-forest-50 dark:hover:bg-forest-700 transition-colors"
          >
            {tC('getDirections')}
          </a>
          <button className="flex-1 py-2.5 rounded-xl bg-forest-600 hover:bg-forest-700 text-white text-sm font-medium transition-colors">
            {tC('bookAppt')}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export function ClinicCards() {
  const t = useTranslations('clinics')

  return (
    <section className="section-pad bg-cream-100 dark:bg-forest-900">
      <div className="max-w-6xl mx-auto px-4">
        {/* Two clinic cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-14">
          <ClinicCard clinicKey="clinic1" />
          <ClinicCard clinicKey="clinic2" />
        </div>

        {/* WooEye section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-forest-800 rounded-3xl p-8 border border-cream-200 dark:border-forest-700 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-gold-400/15 border border-gold-400/30 flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-forest-700 dark:text-cream-100">{t('wooEye.title')}</h3>
                <span className="text-xs bg-gold-400/15 text-gold-600 dark:text-gold-300 border border-gold-400/30 px-2 py-0.5 rounded-full">{t('wooEye.tag')}</span>
              </div>
              <p className="text-charcoal/70 dark:text-cream-200/65 text-sm leading-relaxed">{t('wooEye.desc')}</p>
            </div>
          </div>
        </motion.div>

        {/* EYEPLUS network */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-forest-600 dark:bg-forest-700 rounded-2xl p-6 text-white text-center"
        >
          <div className="text-gold-300 font-bold text-lg mb-2">{t('network.title')}</div>
          <p className="text-white/70 text-sm max-w-xl mx-auto">{t('network.desc')}</p>
        </motion.div>
      </div>
    </section>
  )
}
