import { CheckCircle2 } from 'lucide-react'
import { DEPARTMENTS } from '../data'

export default function StepDepartment({ selectedId, onSelect }) {
  return (
    <div className="motion-safe:animate-fade-up motion-reduce:animate-none">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Choose a department</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Select the area of care you need.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {DEPARTMENTS.map((dept, index) => {
          const Icon = dept.icon
          const selected = selectedId === dept.id
          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => onSelect(dept.id)}
              aria-pressed={selected}
              className={`group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 dark:focus-visible:ring-offset-slate-900 ${
                selected
                  ? 'border-teal-600 bg-teal-50 shadow-card motion-safe:animate-pop dark:border-teal-500 dark:bg-teal-950/40'
                  : 'border-slate-200 bg-white hover:border-teal-200 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-teal-800'
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span
                className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition ${
                  selected
                    ? 'bg-teal-700 text-white'
                    : 'bg-teal-50 text-teal-700 group-hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-300 dark:group-hover:bg-teal-900/60'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  {dept.name}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {dept.description}
                </span>
              </span>
              {selected && (
                <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
