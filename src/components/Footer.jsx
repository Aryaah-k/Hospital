import { HeartPulse, Phone, Mail, MapPin } from 'lucide-react'
import { HOSPITAL_NAME, HOSPITAL_PHONE, HOSPITAL_ADDRESS, NAV_LINKS } from '../data'

const COPYRIGHT_YEAR = new Date().getFullYear()

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="border-t border-teal-100 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-base font-bold text-teal-800 dark:text-teal-300">{HOSPITAL_NAME}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Compassionate, modern healthcare for you and your family. Book online and get the care you deserve.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">Quick links</h3>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleNav(link.href)}
                  className="rounded text-sm text-slate-600 transition hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:text-slate-400 dark:hover:text-teal-300"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <span>{HOSPITAL_ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 flex-shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <a
                href={`tel:${HOSPITAL_PHONE.replace(/[^\d+]/g, '')}`}
                className="rounded transition hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:hover:text-teal-300"
              >
                {HOSPITAL_PHONE}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 flex-shrink-0 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              <a
                href="mailto:care@citycarehospital.com"
                className="rounded transition hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:hover:text-teal-300"
              >
                care@citycarehospital.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6">
          <p>© {COPYRIGHT_YEAR} {HOSPITAL_NAME}. All rights reserved.</p>
          <p>For emergencies, call your local emergency number.</p>
        </div>
      </div>
    </footer>
  )
}
