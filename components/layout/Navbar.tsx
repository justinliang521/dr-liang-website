'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'

const EyeLeafLogo = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Leaf shape */}
    <path
      d="M18 4C18 4 6 10 6 20C6 26.627 11.373 32 18 32C24.627 32 30 26.627 30 20C30 10 18 4 18 4Z"
      fill="currentColor"
      opacity="0.15"
    />
    <path
      d="M18 4C18 4 6 10 6 20C6 26.627 11.373 32 18 32"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Eye shape */}
    <path
      d="M8 20C8 20 12 14 18 14C24 14 28 20 28 20C28 20 24 26 18 26C12 26 8 20 8 20Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    {/* Pupil */}
    <circle cx="18" cy="20" r="3" fill="currentColor" />
    {/* Light reflection */}
    <circle cx="19.5" cy="18.5" r="1" fill="white" opacity="0.8" />
    {/* Vein line in leaf */}
    <path
      d="M18 4L18 13"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.4"
    />
  </svg>
)

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

export function Navbar() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: `/${locale}`,              label: t('home') },
    { href: `/${locale}/about`,        label: t('about') },
    { href: `/${locale}/expertise`,    label: t('expertise') },
    { href: `/${locale}/clinics`,      label: t('clinics') },
    { href: `/${locale}/publications`, label: t('publications') },
  ]

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === `/${locale}` || pathname === `/${locale}/`
    return pathname.startsWith(href)
  }

  const toggleLocale = () => {
    const next = locale === 'zh-TW' ? 'en' : 'zh-TW'
    const segments = pathname.split('/')
    segments[1] = next
    router.push(segments.join('/'))
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-forest-900/90 backdrop-blur-md shadow-sm"
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2.5 text-forest-600 dark:text-gold-400 hover:opacity-80 transition-opacity">
          <EyeLeafLogo />
          <div className="leading-tight">
            <div className="text-base font-bold tracking-wide">光與自然</div>
            <div className="text-[10px] text-forest-500 dark:text-cream-300 tracking-widest uppercase font-sans">Light &amp; Nature</div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`nav-link px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive(href)
                    ? 'text-forest-600 dark:text-gold-400 active'
                    : 'text-charcoal/80 dark:text-cream-200 hover:text-forest-600 dark:hover:text-gold-300'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLocale}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full border border-forest-500/30 text-xs font-medium text-forest-600 dark:text-gold-400 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
          >
            {t('langToggle')}
          </button>

          {/* Dark mode toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full text-forest-600 dark:text-gold-300 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          )}

          {/* Book CTA */}
          <Link
            href={`/${locale}/clinics`}
            className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white text-sm font-medium rounded-full transition-colors shadow-sm"
          >
            {t('book')}
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-md text-forest-600 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 bg-current rounded-full origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block h-0.5 bg-current rounded-full"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block h-0.5 bg-current rounded-full origin-center"
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white/95 dark:bg-forest-900/95 backdrop-blur-md border-t border-forest-100 dark:border-forest-800"
          >
            <ul className="px-4 py-3 space-y-1">
              {navLinks.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive(href)
                        ? 'bg-forest-50 dark:bg-forest-800 text-forest-600 dark:text-gold-400'
                        : 'text-charcoal/80 dark:text-cream-200 hover:bg-forest-50 dark:hover:bg-forest-800'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="flex items-center gap-2 pt-2 border-t border-forest-100 dark:border-forest-800"
              >
                <button
                  onClick={toggleLocale}
                  className="flex-1 py-2 rounded-lg border border-forest-500/30 text-sm text-center text-forest-600 dark:text-gold-400 hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                >
                  {t('langToggle')}
                </button>
                <Link
                  href={`/${locale}/clinics`}
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 py-2 rounded-lg bg-forest-600 text-white text-sm text-center font-medium hover:bg-forest-700 transition-colors"
                >
                  {t('book')}
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
