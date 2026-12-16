import { DEPARTMENTS } from '../data'
import DepartmentCard from './DepartmentCard'
import useInView from '../hooks/useInView'

export default function Departments() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section id="departments" className="bg-white py-16 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          ref={ref}
          className={`mx-auto max-w-2xl text-center ${
            isInView ? 'motion-safe:animate-fade-up motion-reduce:animate-none' : 'motion-safe:opacity-0'
          }`}
        >
          <p className="inline-flex items-center rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
            Our departments
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Care for every need
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            From routine checkups to specialized treatment, our teams are here to help.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((dept, index) => (
            <DepartmentCard key={dept.id} department={dept} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
