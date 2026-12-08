import { Plus } from '@phosphor-icons/react'
import type { FaqEntry } from '@/types/content'

interface FaqItemProps {
  entry: FaqEntry
  /** Mismo nombre en todos los ítems: al abrir uno se cierra el resto. */
  group: string
}

export function FaqItem({ entry, group }: FaqItemProps) {
  return (
    <details name={group} className="group border-b border-ink/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-xl transition-colors hover:text-berry sm:text-2xl">
        {entry.question}
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition duration-500 ease-soft group-open:rotate-45 group-open:border-rose group-open:bg-rose group-open:text-ivory">
          <Plus size={18} />
        </span>
      </summary>
      <p className="max-w-2xl pb-7 leading-relaxed text-pretty text-muted">{entry.answer}</p>
    </details>
  )
}
