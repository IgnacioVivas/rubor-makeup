import type { Icon } from '@phosphor-icons/react'

export type SectionId =
  'inicio' | 'sobre-mi' | 'servicios' | 'portfolio' | 'proceso' | 'preguntas' | 'contacto'

export interface NavLink {
  id: SectionId
  label: string
}

export interface Stat {
  value: string
  label: string
}

export interface Service {
  id: string
  title: string
  summary: string
  includes: string[]
  duration: string
  priceFrom: number
  image: string
  imageAlt: string
  featured?: boolean
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  caption: string
  wide?: boolean
}

export interface ProcessStep {
  title: string
  description: string
  icon: Icon
}

export interface FaqEntry {
  question: string
  answer: string
}

export interface ContactChannel {
  label: string
  value: string
  icon: Icon
  href?: string
}
