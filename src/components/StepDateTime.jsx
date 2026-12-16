import { useMemo } from 'react'
import { CalendarDays, Clock, CheckCircle2 } from 'lucide-react'
import { getAvailableDates, getTimeSlots, formatDateLong, formatDateISO, isSlotBooked } from '../data'

export default function StepDateTime({
  doctorId,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}) {
  const dates = useMemo(() => getAvailableDates(), [])
  const slots = useMemo(() => getTimeSlots(), [])

  return (
    <div className="motion-safe:animate-fade-up motion-reduce:animate-none">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pick a date &amp; time</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Choose an available slot. Sundays are closed for regular appointments.
      </p>

      <div className="mt-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <CalendarDays className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span id="date-label">Available dates</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-labelledby="date-label">
          {dates.map((date, index) => {
            const iso = formatDateISO(date)
            const selected = selectedDate === iso
            return (
              <button
                key={iso}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onSelectDate(iso)}
                className={`rounded-xl border px-3 py-3 text-left transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 motion-reduce:hover:translate-y-0 ${
                  selected
                    ? 'border-teal-600 bg-teal-600 text-white shadow-sm motion-safe:animate-pop'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-teal-800 dark:hover:bg-slate-800'
                }`}
                style={{ animationDelay: `${index * 35}ms` }}
              >
                <span className={`block text-xs font-medium ${selected ? 'text-teal-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span className="mt-1 block text-sm font-semibold">
                  {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
          <span id="time-label">Available time slots</span>
        </div>
        {!selectedDate && (
          <p className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
            Select a date to see available times.
          </p>
        )}
        {selectedDate && (
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-labelledby="time-label">
            {slots.map((slot, index) => {
              const booked = isSlotBooked(selectedDate, slot, doctorId)
              const selected = selectedTime === slot
              return (
                <button
                  key={slot}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={`${slot}${booked ? ', booked' : ''}`}
                  disabled={booked}
                  onClick={() => onSelectTime(slot)}
                  className={`relative rounded-xl border px-3 py-2.5 text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 motion-reduce:hover:translate-y-0 ${
                    booked
                      ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-600'
                      : selected
                        ? 'border-teal-600 bg-teal-600 text-white shadow-sm motion-safe:animate-pop'
                        : 'border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50/50 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-teal-800 dark:hover:bg-slate-800'
                  }`}
                  style={{ animationDelay: `${index * 20}ms` }}
                >
                  {slot}
                  {selected && (
                    <CheckCircle2 className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-white text-teal-600 dark:bg-slate-900" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>
        )}
        {selectedDate && (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Showing slots for {formatDateLong(new Date(`${selectedDate}T00:00:00`))}. Unavailable slots are disabled.
          </p>
        )}
      </div>
    </div>
  )
}
