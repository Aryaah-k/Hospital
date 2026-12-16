import useCountUp from '../hooks/useCountUp'
import useInView from '../hooks/useInView'

export default function StatCard({ stat, delay = 0 }) {
  const [ref, isInView] = useInView({ threshold: 0.3 })
  const count = useCountUp(stat.value, 1600, isInView)

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-teal-100/80 bg-white/80 p-4 shadow-card backdrop-blur-sm motion-safe:animate-fade-up motion-reduce:animate-none dark:border-slate-800 dark:bg-slate-900/70"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-2xl font-extrabold text-teal-700 dark:text-teal-400 sm:text-3xl">
        {count.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="mt-1 text-xs font-medium leading-snug text-slate-600 dark:text-slate-400 sm:text-sm">
        {stat.label}
      </p>
    </div>
  )
}
