import { stats } from '@/content/about'

export function AboutStats() {
  return (
    <dl className="mt-10 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10">
      {stats.map(({ value, label }) => (
        <div
          key={label}
          className="flex flex-col-reverse gap-1 px-3 py-6 text-center first:pl-0 last:pr-0 sm:px-6"
        >
          <dt className="text-xs leading-snug text-muted sm:text-sm">{label}</dt>
          <dd className="font-display text-3xl font-light text-ink sm:text-4xl">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
