import { getTranslations } from 'next-intl/server'
import { SpecialtyCards } from '@/components/expertise/SpecialtyCards'

export default async function ExpertisePage() {
  const t = await getTranslations('expertise')

  return (
    <>
      {/* Page header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-forest-600 to-forest-500 dark:from-forest-900 dark:to-forest-800 text-white relative overflow-hidden">
        <svg
          viewBox="0 0 200 200"
          className="absolute right-0 bottom-0 w-64 h-64 text-forest-500 opacity-20 pointer-events-none"
          fill="currentColor"
        >
          <path d="M100 5C100 5 20 40 20 110C20 153.2 56.7 185 100 185C143.3 185 180 153.2 180 110C180 40 100 5 100 5Z" />
        </svg>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-gold-300 text-xs uppercase tracking-widest font-sans mb-3">Specialties</p>
          <h1 className="text-4xl md:text-5xl font-black mb-4">{t('title')}</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">{t('subtitle')}</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="w-16 h-px bg-gold-400/40" />
            <div className="w-2 h-2 rounded-full bg-gold-400" />
            <div className="w-16 h-px bg-gold-400/40" />
          </div>
        </div>
      </section>

      <SpecialtyCards />

      {/* Perfect Myopia Feature */}
      <section className="py-16 bg-gradient-to-br from-forest-700 to-forest-600 dark:from-forest-900 dark:to-forest-800 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="text-xs text-gold-300 uppercase tracking-widest font-sans">梁醫師獨特觀點</span>
                <h2 className="text-2xl md:text-3xl font-bold">「完美近視」哲學</h2>
                <p className="text-white/75 leading-relaxed">
                  約300度的近視，讓眼球在中年後無需老花眼鏡即可閱讀。梁醫師認為，科學化的近視管理不只是「防止度數加深」，而是讓孩子在最適合的度數範圍內健康成長，享受一生視力的最大效益。
                </p>
                <p className="text-white/75 leading-relaxed">
                  The &ldquo;Perfect Myopia&rdquo; (~300 degrees) concept: managed mild myopia allows natural near-vision reading in middle age without reading glasses — a lifelong visual advantage.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 rounded-full bg-gold-400/20 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-4 rounded-full bg-gold-400/20 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }} />
                  <div className="absolute inset-8 rounded-full bg-gold-400/30 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-black text-gold-300">300°</div>
                      <div className="text-xs text-white/70 mt-1">完美近視</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
