import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Timeline } from '@/components/about/Timeline'
import { Credentials } from '@/components/about/Credentials'
import { Philosophy } from '@/components/about/Philosophy'

export default async function AboutPage() {
  const t = await getTranslations('about')

  return (
    <>
      {/* Page header with photo */}
      <section className="pt-32 pb-0 bg-gradient-to-b from-forest-600 to-forest-500 dark:from-forest-900 dark:to-forest-800 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end gap-8 md:gap-16">
            {/* Text */}
            <div className="flex-1 pb-12 text-center md:text-left">
              <p className="text-gold-300 text-xs uppercase tracking-widest font-sans mb-3">Dr. Liang Chih-Kai</p>
              <h1 className="text-4xl md:text-5xl font-black mb-4">{t('title')}</h1>
              <p className="text-white/70 text-lg max-w-xl leading-relaxed">{t('subtitle')}</p>
              <div className="mt-6 flex items-center justify-center md:justify-start gap-3">
                <div className="w-16 h-px bg-gold-400/40" />
                <div className="w-2 h-2 rounded-full bg-gold-400" />
                <div className="w-16 h-px bg-gold-400/40" />
              </div>
            </div>
            {/* Photo — sits at the bottom of the banner */}
            <div className="relative w-56 md:w-64 shrink-0 self-end">
              <div className="relative rounded-t-2xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <Image
                  src="/images/dr-liang.jpg"
                  alt="梁智凱醫師 Dr. Liang Chih-Kai"
                  fill
                  className="object-cover"
                  style={{ objectPosition: '50% 5%' }}
                  sizes="256px"
                  quality={100}
                  unoptimized
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio intro */}
      <section className="py-14 bg-white dark:bg-forest-800/40">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-charcoal/75 dark:text-cream-200/70 text-lg leading-relaxed text-center">
            {t('bio.body')}
          </p>
        </div>
      </section>

      <Timeline />
      <Credentials />
      <Philosophy />
    </>
  )
}
