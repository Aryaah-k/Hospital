import { useState } from 'react'
import { User, Phone, Mail, MessageSquare } from 'lucide-react'

function validate(patient) {
  const errors = {}
  const name = patient.name.trim()
  const phone = patient.phone.trim()
  const email = patient.email.trim()

  if (!name) {
    errors.name = 'Full name is required.'
  } else if (name.length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!phone) {
    errors.phone = 'Phone number is required.'
  } else if (!/^[+]?[\d\s().-]{7,20}$/.test(phone)) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (!email) {
    errors.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  return errors
}

function Field({ id, label, icon: Icon, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        {children}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function StepDetails({ patient, onChange, onSubmit, onBack }) {
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const next = validate({ ...patient })
    setErrors((prev) => ({ ...prev, [field]: next[field] }))
  }

  const handleChange = (field, value) => {
    onChange(field, value)
    if (touched[field]) {
      const next = validate({ ...patient, [field]: value })
      setErrors((prev) => ({ ...prev, [field]: next[field] }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(patient)
    setErrors(nextErrors)
    setTouched({ name: true, phone: true, email: true, reason: true })
    if (Object.keys(nextErrors).length === 0) {
      onSubmit()
    }
  }

  const inputBase =
    'w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500'
  const inputNormal = 'border-slate-200 dark:border-slate-700'
  const inputError = 'border-rose-300 bg-rose-50/30 dark:border-rose-700 dark:bg-rose-950/10'

  return (
    <div className="motion-safe:animate-fade-up motion-reduce:animate-none">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your details</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        We’ll use this information to confirm your appointment.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <Field id="patient-name" label="Full name *" icon={User} error={errors.name}>
          <input
            id="patient-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            value={patient.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
            required
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="patient-phone" label="Phone number *" icon={Phone} error={errors.phone}>
            <input
              id="patient-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              value={patient.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              aria-invalid={!!errors.phone}
              className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
              required
            />
          </Field>

          <Field id="patient-email" label="Email address *" icon={Mail} error={errors.email}>
            <input
              id="patient-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={patient.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={!!errors.email}
              className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
              required
            />
          </Field>
        </div>

        <div>
          <label htmlFor="patient-reason" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
            Reason for visit <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-3.5 text-slate-400">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <textarea
              id="patient-reason"
              name="reason"
              rows={4}
              placeholder="Briefly describe your concern..."
              value={patient.reason}
              onChange={(e) => handleChange('reason', e.target.value)}
              className={`${inputBase} ${inputNormal} resize-none pl-10`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Back
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            Confirm booking
          </button>
        </div>
      </form>
    </div>
  )
}
