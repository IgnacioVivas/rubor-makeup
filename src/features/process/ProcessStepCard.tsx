import type { ProcessStep } from '@/types/content'

interface ProcessStepCardProps {
  step: ProcessStep
  number: number
}

export function ProcessStepCard({ step, number }: ProcessStepCardProps) {
  const { icon: Icon, title, description } = step

  return (
    <article className="border-t border-ivory/15 pt-8">
      <div className="flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-full bg-ivory/5 text-blush ring-1 ring-ivory/10">
          <Icon size={26} weight="light" />
        </span>
        <span aria-hidden="true" className="font-display text-5xl font-light text-ivory/15 italic">
          {String(number).padStart(2, '0')}
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl font-normal">{title}</h3>
      <p className="mt-3 leading-relaxed text-pretty text-ivory/65">{description}</p>
    </article>
  )
}
