import { ArrowRight } from 'lucide-react'
import useInView from '../hooks/useInView'

export default function DepartmentCard({ department, index }) {
  const [ref, isInView] = useInView({ threshold: 0.15 })
  const Icon = department.icon

  const handleBook = () => {
    const el = document.getElementById('book')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      ref={ref}
      className={`group rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-soft motion-reduce:hover:translate-y-0 dark:border-slate-800 dark:bg-slate-900 ${
        isInView ? 'motion-safe:animate-fade-up motion-reduce:animate-none' : 'motion-safe:opacity-0'
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white dark:bg-teal-950/60 dark:text-teal-300 dark:group-hover:bg-teal-600 dark:group-hover:text-white">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{department.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {department.description}
      </p>
      <button
        type="button"
        onClick={handleBook}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition hover:text-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:text-teal-400 dark:hover:text-teal-300 dark:focus-visible:ring-offset-slate-900"
      >
        Book a visit
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </div>
  )
}
