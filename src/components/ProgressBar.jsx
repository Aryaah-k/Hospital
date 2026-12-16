import { Check } from 'lucide-react'
import { BOOKING_STEPS } from '../data'

export default function ProgressBar({ currentStep }) {
  const percent = ((currentStep - 1) / (BOOKING_STEPS.length - 1)) * 100

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        {BOOKING_STEPS.map((step) => {
          const isCompleted = currentStep > step.id
          const isActive = currentStep === step.id
          return (
            <div key={step.id} className="flex flex-1 flex-col items-center text-center">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300 ${
                  isCompleted
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : isActive
                      ? 'border-teal-600 bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500'
                }`}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Step ${step.id}: ${step.label}${isCompleted ? ', completed' : isActive ? ', current' : ''}`}
              >
                {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : step.id}
              </div>
              <span
                className={`mt-2 hidden text-xs font-medium sm:block ${
                  isActive
                    ? 'text-teal-700 dark:text-teal-300'
                    : isCompleted
                      ? 'text-teal-600 dark:text-teal-400'
                      : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden="true">
        <div
          className="h-full rounded-full bg-teal-600 transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300 sm:hidden">
        Step {currentStep} of {BOOKING_STEPS.length}: {BOOKING_STEPS[currentStep - 1].label}
      </p>
    </div>
  )
}
