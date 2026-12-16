import { CheckCircle2, Award } from 'lucide-react'
import { DOCTORS, DEPARTMENTS } from '../data'

export default function StepDoctor({ departmentId, selectedId, onSelect }) {
  const department = DEPARTMENTS.find((d) => d.id === departmentId)
  const doctors = DOCTORS.filter((d) => d.departmentId === departmentId)

  return (
    <div className="motion-safe:animate-fade-up motion-reduce:animate-none">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Choose a doctor</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        {department ? `Showing specialists in ${department.name}.` : 'Select a doctor to continue.'}
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {doctors.map((doctor, index) => {
          const selected = selectedId === doctor.id
          return (
            <button
              key={doctor.id}
              type="button"
              onClick={() => onSelect(doctor.id)}
              aria-pressed={selected}
              className={`group relative flex items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 dark:focus-visible:ring-offset-slate-900 ${
                selected
                  ? 'border-teal-600 bg-teal-50 shadow-card motion-safe:animate-pop dark:border-teal-500 dark:bg-teal-950/40'
                  : 'border-slate-200 bg-white hover:border-teal-200 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-teal-800'
              }`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <span
                className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  selected
                    ? 'bg-teal-700 text-white'
                    : 'bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200'
                }`}
                aria-hidden="true"
              >
                {doctor.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                  {doctor.name}
                </span>
                <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                  {doctor.specialty}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {doctor.years} years experience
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
