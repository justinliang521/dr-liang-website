import { getTranslations } from 'next-intl/server'
import { Publications } from '@/components/publications/Publications'

export default async function PublicationsPage() {
  const t = await getTranslations('publications')

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-forest-600 to-forest-500 dark:from-forest-900 dark:to-forest-800 text-white relative overflow-hidden">
        <svg
          viewBox="0 0 200 200"
          className="absolute right-0 top-0 w-64 h-64 text-forest-500 opacity-15 pointer-events-none"
          fill="currentColor"
        >
          <path d="M100 5C100 5 20 40 20 110C20 153.2 56.7 185 100 185C143.3 185 180 153.2 180 110C180 40 100 5 100 5Z" />
        </svg>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-gold-300 text-xs uppercase tracking-widest font-sans mb-3">Publications &amp; Media</p>
          <h1 className="text-4xl md:text-5xl font-black mb-4">{t('title')}</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">{t('subtitle')}</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-gold-400/40" />
            <div className="w-2 h-2 rounded-full bg-gold-400" />
            <div className="w-16 h-px bg-gold-400/40" />
          </div>
        </div>
      </section>

      <Publications />
    </>
  )
}
