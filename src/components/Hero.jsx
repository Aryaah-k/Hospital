import { Calendar, ShieldCheck, Clock } from 'lucide-react'
import StatCard from './StatCard'
import { STATS } from '../data'

export default function Hero({ onBookNow }) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 via-white to-surface-light dark:from-teal-950/30 dark:via-slate-950 dark:to-surface-dark">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl motion-safe:animate-drift motion-reduce:animate-none dark:bg-teal-700/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 left-10 h-56 w-56 rounded-full bg-cyan-100/60 blur-3xl motion-safe:animate-drift motion-reduce:animate-none dark:bg-cyan-900/20"
        style={{ animationDelay: '2s' }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
        <div className="relative z-10">
          <p
            className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 motion-safe:animate-fade-up motion-reduce:animate-none dark:bg-teal-900/60 dark:text-teal-200"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
            Trusted care, close to home
          </p>

          <h1
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 motion-safe:animate-fade-up motion-reduce:animate-none dark:text-white sm:text-5xl"
            style={{ animationDelay: '100ms' }}
          >
            Your health,{' '}
            <span className="text-teal-700 dark:text-teal-400">our priority.</span>
          </h1>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 motion-safe:animate-fade-up motion-reduce:animate-none dark:text-slate-300 sm:text-lg"
            style={{ animationDelay: '200ms' }}
          >
            Book appointments with trusted specialists at CityCare Hospital.
            Quality care, simple scheduling, and a team that puts you first.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-4 motion-safe:animate-fade-up motion-reduce:animate-none"
            style={{ animationDelay: '300ms' }}
          >
            <div className="relative">
              <span
                className="absolute inset-0 rounded-xl bg-teal-500/30 motion-safe:animate-pulse-ring motion-reduce:hidden"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={onBookNow}
                className="relative inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book an appointment
              </button>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                Verified doctors
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                Same-week slots
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat, index) => (
              <StatCard key={stat.id} stat={stat} delay={400 + index * 100} />
            ))}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-lg motion-safe:animate-fade-up motion-reduce:animate-none lg:max-w-none"
          style={{ animationDelay: '250ms' }}
        >
          <div className="rounded-2xl border border-teal-100 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">Patient care monitor</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Live &amp; compassionate</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse motion-reduce:animate-none" aria-hidden="true" />
                Online
              </span>
            </div>

            <div className="mt-6 rounded-xl bg-teal-950/[0.03] p-4 dark:bg-teal-400/[0.05]">
              <svg
                viewBox="0 0 600 120"
                className="h-28 w-full sm:h-32"
                role="img"
                aria-label="Heartbeat line illustration"
              >
                <defs>
                  <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0f766e" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#0d9488" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 60 H120 L150 60 L170 20 L190 100 L210 35 L230 75 L250 60 H320 L350 60 L370 20 L390 100 L410 35 L430 75 L450 60 H600"
                  fill="none"
                  stroke="url(#ecgGradient)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1000"
                  strokeDashoffset="1000"
                  className="motion-safe:animate-draw-ecg motion-reduce:[stroke-dashoffset:0]"
                />
              </svg>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Next available</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">Today</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Slots open across departments</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Patient rating</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">4.9 / 5</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Based on real visits</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
