import { Check, Calendar, Clock, UserRound, Building2, Hash, RotateCcw } from 'lucide-react'
import { DEPARTMENTS, DOCTORS, CONFETTI_COLORS, formatDateLong } from '../data'

export default function Confirmation({ state, onReset }) {
  const department = DEPARTMENTS.find((d) => d.id === state.departmentId)
  const doctor = DOCTORS.find((d) => d.id === state.doctorId)
  const dateLabel = state.date ? formatDateLong(new Date(`${state.date}T00:00:00`)) : ''

  const confetti = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${(i * 100) / 18}%`,
    delay: `${(i % 6) * 0.12}s`,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: i % 3 === 0 ? 10 : 7,
    duration: `${1.4 + (i % 4) * 0.2}s`,
  }))

  return (
    <div className="relative overflow-hidden py-4 motion-safe:animate-fade-up motion-reduce:animate-none">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40" aria-hidden="true">
        {confetti.map((piece) => (
          <span
            key={piece.id}
            className="absolute top-0 rounded-sm motion-safe:animate-confetti-fall motion-reduce:hidden"
            style={{
              left: piece.left,
              width: piece.size,
              height: piece.size * 1.6,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg motion-safe:animate-bounce-in motion-reduce:animate-none">
            <Check className="h-8 w-8" aria-hidden="true" />
          </div>
        </div>

        <h3 className="mt-6 text-2xl font-extrabold text-slate-900 dark:text-white">Appointment confirmed</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          We’ve received your booking request. A confirmation will be sent to your email.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 dark:bg-teal-950/50">
          <Hash className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
          <span className="text-sm font-semibold text-teal-800 dark:text-teal-200">
            Reference: {state.reference}
          </span>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-left dark:border-slate-800 dark:bg-slate-800/40">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Appointment details</h4>
          <dl className="mt-4 space-y-3">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Department</dt>
                <dd className="text-sm font-medium text-slate-800 dark:text-slate-100">{department?.name}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UserRound className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Doctor</dt>
                <dd className="text-sm font-medium text-slate-800 dark:text-slate-100">{doctor?.name}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Date</dt>
                <dd className="text-sm font-medium text-slate-800 dark:text-slate-100">{dateLabel}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Time</dt>
                <dd className="text-sm font-medium text-slate-800 dark:text-slate-100">{state.time}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UserRound className="mt-0.5 h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Patient</dt>
                <dd className="text-sm font-medium text-slate-800 dark:text-slate-100">{state.patient.name}</dd>
                <dd className="text-xs text-slate-500 dark:text-slate-400">{state.patient.email}</dd>
              </div>
            </div>
          </dl>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Book another appointment
        </button>
      </div>
    </div>
  )
}
