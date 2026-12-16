import { useReducer } from 'react'
import { CalendarHeart } from 'lucide-react'
import ProgressBar from './ProgressBar'
import StepDepartment from './StepDepartment'
import StepDoctor from './StepDoctor'
import StepDateTime from './StepDateTime'
import StepDetails from './StepDetails'
import BookingSummary from './BookingSummary'
import Confirmation from './Confirmation'
import useInView from '../hooks/useInView'
import { generateReference } from '../data'

const initialState = {
  step: 1,
  departmentId: null,
  doctorId: null,
  date: null,
  time: null,
  patient: { name: '', phone: '', email: '', reason: '' },
  reference: null,
}

function bookingReducer(state, action) {
  switch (action.type) {
    case 'SELECT_DEPARTMENT':
      return {
        ...state,
        departmentId: action.payload,
        doctorId: null,
        date: null,
        time: null,
      }
    case 'SELECT_DOCTOR':
      return {
        ...state,
        doctorId: action.payload,
        date: null,
        time: null,
      }
    case 'SELECT_DATE':
      return {
        ...state,
        date: action.payload,
        time: null,
      }
    case 'SELECT_TIME':
      return { ...state, time: action.payload }
    case 'UPDATE_PATIENT':
      return {
        ...state,
        patient: { ...state.patient, [action.field]: action.value },
      }
    case 'NEXT_STEP':
      return { ...state, step: Math.min(state.step + 1, 4) }
    case 'PREV_STEP':
      return { ...state, step: Math.max(state.step - 1, 1) }
    case 'CONFIRM':
      return { ...state, step: 5, reference: generateReference() }
    case 'RESET':
      return { ...initialState }
    default:
      return state
  }
}

export default function BookingSystem() {
  const [state, dispatch] = useReducer(bookingReducer, initialState)
  const [sectionRef, sectionInView] = useInView({ threshold: 0.1 })

  const canContinue =
    (state.step === 1 && !!state.departmentId) ||
    (state.step === 2 && !!state.doctorId) ||
    (state.step === 3 && !!state.date && !!state.time) ||
    state.step === 4

  return (
    <section id="book" className="bg-surface-light py-16 dark:bg-surface-dark sm:py-20">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-5xl px-4 sm:px-6 ${
          sectionInView ? 'motion-safe:animate-fade-up motion-reduce:animate-none' : 'motion-safe:opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
            <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
            Easy scheduling
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Book your appointment
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Choose a department, pick a doctor, and find a time that works for you.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-start">
          <div className="rounded-2xl border border-teal-100/80 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-2">
            {state.step < 5 ? (
              <>
                <ProgressBar currentStep={state.step} />
                <div className="mt-6" key={state.step}>
                  {state.step === 1 && (
                    <StepDepartment
                      selectedId={state.departmentId}
                      onSelect={(id) => dispatch({ type: 'SELECT_DEPARTMENT', payload: id })}
                    />
                  )}
                  {state.step === 2 && (
                    <StepDoctor
                      departmentId={state.departmentId}
                      selectedId={state.doctorId}
                      onSelect={(id) => dispatch({ type: 'SELECT_DOCTOR', payload: id })}
                    />
                  )}
                  {state.step === 3 && (
                    <StepDateTime
                      doctorId={state.doctorId}
                      selectedDate={state.date}
                      selectedTime={state.time}
                      onSelectDate={(date) => dispatch({ type: 'SELECT_DATE', payload: date })}
                      onSelectTime={(time) => dispatch({ type: 'SELECT_TIME', payload: time })}
                    />
                  )}
                  {state.step === 4 && (
                    <StepDetails
                      patient={state.patient}
                      onChange={(field, value) => dispatch({ type: 'UPDATE_PATIENT', field, value })}
                      onSubmit={() => dispatch({ type: 'CONFIRM' })}
                      onBack={() => dispatch({ type: 'PREV_STEP' })}
                    />
                  )}
                </div>

                {state.step < 4 && (
                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'PREV_STEP' })}
                      disabled={state.step === 1}
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch({ type: 'NEXT_STEP' })}
                      disabled={!canContinue}
                      className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 dark:focus-visible:ring-offset-slate-900 dark:disabled:bg-slate-700 dark:disabled:text-slate-400"
                    >
                      Continue
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Confirmation
                state={state}
                onReset={() => dispatch({ type: 'RESET' })}
              />
            )}
          </div>

          <div className="lg:sticky lg:top-24">
            <BookingSummary state={state} />
          </div>
        </div>
      </div>
    </section>
  )
}
