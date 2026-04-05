'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'

const LeafBg = () => (
  <svg
    viewBox="0 0 200 200"
    className="absolute bottom-0 right-0 w-64 h-64 opacity-5 pointer-events-none"
    fill="currentColor"
  >
    <path d="M100 10C100 10 20 50 20 120C20 164.2 56.7 200 100 200C143.3 200 180 164.2 180 120C180 50 100 10 100 10Z" />
    <path d="M100 10L100 90" stroke="white" strokeWidth="3" fill="none" opacity="0.4" />
    <path d="M100 50 Q120 70 140 60" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
    <path d="M100 70 Q80 90 60 80" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
  </svg>
)

export function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const locale = useLocale()

  const navLinks = [
    { href: `/${locale}`,              label: tNav('home') },
    { href: `/${locale}/about`,        label: tNav('about') },
    { href: `/${locale}/expertise`,    label: tNav('expertise') },
    { href: `/${locale}/clinics`,      label: tNav('clinics') },
    { href: `/${locale}/publications`, label: tNav('publications') },
  ]

  return (
    <footer className="relative bg-forest-600 dark:bg-forest-900 text-white overflow-hidden">
      <LeafBg />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold tracking-wide">{t('brand')}</h3>
              <p className="text-cream-300/70 text-sm mt-1 italic">{t('tagline')}</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              梁智凱醫師 · Dr. Liang Chih-Kai<br />
              眼科專科醫師 · Ophthalmologist
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gold-300 bg-gold-400/20 px-2.5 py-1 rounded-full border border-gold-400/30">
                EYEPLUS 聚英視光
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gold-300 uppercase tracking-widest">{t('nav')}</h4>
            <ul className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/70 hover:text-gold-300 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gold-300 uppercase tracking-widest">{t('contact')}</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-gold-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {t('phone1')}
              </p>
              <p className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-gold-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {t('address1')}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <p className="text-white/40 text-xs">{t('copyright')}</p>
          <p className="text-white/30 text-xs max-w-sm text-right">{t('disclaimer')}</p>
        </div>
      </div>
    </footer>
  )
}
