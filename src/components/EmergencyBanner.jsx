import { PhoneCall, Siren } from 'lucide-react'
import { EMERGENCY_INFO } from '../data'
import useInView from '../hooks/useInView'

export default function EmergencyBanner() {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  return (
    <section className="bg-white py-6 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          ref={ref}
          className={`flex flex-col gap-4 rounded-2xl border border-rose-100 bg-gradient-to-r from-rose-50 to-orange-50 p-5 shadow-card dark:border-rose-900/40 dark:from-rose-950/30 dark:to-orange-950/20 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
            isInView ? 'motion-safe:animate-fade-up motion-reduce:animate-none' : 'motion-safe:opacity-0'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-300">
              <Siren className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900 dark:text-white">{EMERGENCY_INFO.label}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{EMERGENCY_INFO.message}</p>
            </div>
          </div>
          <a
            href={`tel:${EMERGENCY_INFO.phone.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 sm:self-auto"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {EMERGENCY_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
