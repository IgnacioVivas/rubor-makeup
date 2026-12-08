import { contactChannels } from '@/content/contact'

export function ContactDetails() {
  return (
    <ul className="mt-10 space-y-5">
      {contactChannels.map(({ label, value, icon: Icon, href }) => {
        const content = (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ivory text-rose shadow-sm transition group-hover:bg-rose group-hover:text-ivory">
              <Icon size={22} />
            </span>
            <span>
              <span className="block text-xs font-bold tracking-[0.2em] text-muted uppercase">
                {label}
              </span>
              <span className="font-medium">{value}</span>
            </span>
          </>
        )

        return (
          <li key={label}>
            {href ? (
              <a
                href={href}
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="group flex items-center gap-4"
              >
                {content}
              </a>
            ) : (
              <div className="flex items-center gap-4">{content}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
