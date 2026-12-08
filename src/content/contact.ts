import { Clock, EnvelopeSimple, InstagramLogo, MapPin, WhatsappLogo } from '@phosphor-icons/react'
import { site } from '@/config/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import type { ContactChannel } from '@/types/content'

export const contactChannels: ContactChannel[] = [
  { label: 'WhatsApp', value: site.phoneDisplay, icon: WhatsappLogo, href: buildWhatsAppUrl() },
  {
    label: 'Instagram',
    value: site.instagram.handle,
    icon: InstagramLogo,
    href: site.instagram.url,
  },
  { label: 'Email', value: site.email, icon: EnvelopeSimple, href: `mailto:${site.email}` },
  { label: 'Dónde', value: site.serviceArea, icon: MapPin },
  { label: 'Horarios', value: site.hours, icon: Clock },
]
