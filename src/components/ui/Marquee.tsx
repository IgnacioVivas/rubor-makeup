import { Fragment, type ReactNode } from 'react'

interface MarqueeProps {
  items: readonly string[]
  separator: ReactNode
}

/** Cinta de texto en movimiento continuo. La copia duplicada se oculta a lectores de pantalla. */
export function Marquee({ items, separator }: MarqueeProps) {
  const renderTrack = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <Fragment key={item}>
          <li className="px-6 whitespace-nowrap sm:px-10">{item}</li>
          <li aria-hidden="true">{separator}</li>
        </Fragment>
      ))}
    </ul>
  )

  return (
    <div className="flex overflow-hidden">
      <div className="flex animate-marquee motion-reduce:animate-none">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  )
}
