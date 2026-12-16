import { Calendar, Clock, UserRound, Building2, FileText } from 'lucide-react'
import { DEPARTMENTS, DOCTORS, formatDateLong } from '../data'

function Row({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-100 break-words">
          {value || <span className="text-slate-400 dark:text-slate-500">Not selected</span>}
        </p>
      </div>
    </div>
  )
}

export default function BookingSummary({ state }) {
  const department = DEPARTMENTS.find((d) => d.id === state.departmentId)
  const doctor = DOCTORS.find((d) => d.id === state.doctorId)
  const dateLabel = state.date ? formatDateLong(new Date(`${state.date}T00:00:00`)) : null

  return (
    <aside className="rounded-2xl border border-teal-100/80 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Booking summary</h3>
        {state.step < 5 && (
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
            Live
          </span>
        )}
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Your selections appear here.</p>

      <div className="mt-5 space-y-4">
        <Row icon={Building2} label="Department" value={department?.name} />
        <Row icon={UserRound} label="Doctor" value={doctor?.name} />
        <Row icon={Calendar} label="Date" value={dateLabel} />
        <Row icon={Clock} label="Time" value={state.time} />
        <Row icon={FileText} label="Patient" value={state.patient.name.trim() || null} />
      </div>

      {state.step === 5 && state.reference && (
        <div className="mt-5 rounded-xl bg-teal-50 p-4 dark:bg-teal-950/40">
          <p className="text-xs font-medium uppercase tracking-wide text-teal-700 dark:text-teal-300">Reference</p>
          <p className="mt-1 text-lg font-bold tracking-wide text-teal-800 dark:text-teal-200">{state.reference}</p>
        </div>
      )}

      <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Need to change something? You can go back at any step before confirming.
        </p>
      </div>
    </aside>
  )
}
