import { INFO_CARDS } from '../data'
import useInView from '../hooks/useInView'

function InfoCard({ card, index }) {
  const [ref, isInView] = useInView({ threshold: 0.15 })
  const Icon = card.icon

  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft motion-reduce:hover:translate-y-0 dark:border-slate-800 dark:bg-slate-900 ${
        isInView ? 'motion-safe:animate-fade-up motion-reduce:animate-none' : 'motion-safe:opacity-0'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{card.title}</h3>
      <ul className="mt-3 space-y-2">
        {card.lines.map((line) => (
          <li key={line} className="text-sm text-slate-600 dark:text-slate-300">
            {line}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function InfoCards() {
  return (
    <section id="visit" className="bg-surface-light py-16 dark:bg-surface-dark sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
            Plan your visit
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to know
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            A few details to make your visit smooth and stress-free.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {INFO_CARDS.map((card, index) => (
            <InfoCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
