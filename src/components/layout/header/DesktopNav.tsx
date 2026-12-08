import { navLinks } from '@/config/site'
import { cn } from '@/lib/cn'

interface DesktopNavProps {
  activeId: string | null
}

export function DesktopNav({ activeId }: DesktopNavProps) {
  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul className="flex items-center gap-9">
        {navLinks.map(({ id, label }) => {
          const active = activeId === id
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'relative py-2 text-sm font-medium transition-colors hover:text-ink',
                  'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-rose after:transition-transform after:duration-500 after:ease-soft',
                  active
                    ? 'text-ink after:scale-x-100'
                    : 'text-muted after:scale-x-0 hover:after:scale-x-100',
                )}
              >
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
