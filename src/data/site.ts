export type SocialIcon = 'github' | 'linkedin' | 'x' | 'instagram' | 'email'

export type Project = {
  id: string
  title: string
  category: string
  year: string
  summary: string
  image: string
  href: string
  accent: string
}

export type Social = {
  label: string
  href: string
  icon: SocialIcon
}

export const site = {
  name: 'workwithdhis',
  person: 'Dhis',
  role: 'Product designer and developer',
  tagline: 'I design and build products with a hard edge and a quiet finish.',
  intro:
    'A studio practice for teams that want the work to look exact and the product to hold up in real use.',
  about:
    'I work across product design and front-end development, from the first structure to the shipped interface. The aim is the same every time: fewer distractions, clearer decisions, and a product people trust.',
  email: 'hello@workwithdhis.com',
  location: 'Available for selected projects',
  copyrightYear: '2027',
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    title: 'Product design',
    summary:
      'Interface systems, flows, and visual direction that stay clear as the product grows.',
  },
  {
    title: 'Web development',
    summary:
      'Fast, accessible front ends with the same care as the design that preceded them.',
  },
  {
    title: 'Creative direction',
    summary:
      'A single point of view across brand, product, and launch so the work feels whole.',
  },
]

export const projects: Project[] = [
  {
    id: 'northline',
    title: 'Northline',
    category: 'Brand site',
    year: '2026',
    summary:
      'A quiet marketing site for a logistics studio, built around large type and a restrained product gallery.',
    image: '/projects/northline.svg',
    href: 'https://example.com/northline',
    accent: '#8a6a3d',
  },
  {
    id: 'lumen',
    title: 'Lumen',
    category: 'Product UI',
    year: '2025',
    summary:
      'An editorial product interface for a lighting brand, with a warm palette and a focused shopping path.',
    image: '/projects/lumen.svg',
    href: 'https://example.com/lumen',
    accent: '#6d5a3a',
  },
  {
    id: 'atlas',
    title: 'Atlas',
    category: 'Dashboard',
    year: '2025',
    summary:
      'An operations dashboard that turns dense reporting into a calm daily workspace.',
    image: '/projects/atlas.svg',
    href: 'https://example.com/atlas',
    accent: '#4f5d45',
  },
  {
    id: 'harbor',
    title: 'Harbor',
    category: 'Mobile experience',
    year: '2024',
    summary:
      'A companion app for a members club, designed around short sessions and a single primary action.',
    image: '/projects/harbor.svg',
    href: 'https://example.com/harbor',
    accent: '#3f4a52',
  },
]

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/your-handle', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/your-handle',
    icon: 'linkedin',
  },
  { label: 'X', href: 'https://x.com/your-handle', icon: 'x' },
  {
    label: 'Instagram',
    href: 'https://instagram.com/your-handle',
    icon: 'instagram',
  },
  { label: 'Email', href: 'mailto:hello@workwithdhis.com', icon: 'email' },
]
