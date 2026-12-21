import { archivePath } from './projects.ts'

export const textileLibraryPath = '/textile-library/'
export const libraryPath = '/library/'
export const aboutPath = '/about/'
export const processPath = '/about/process/'

export type NavLink = {
  label: string
  href: string
}

export type NavItem = {
  label: string
  href: string
  children?: NavLink[]
}

export const mainNav: NavItem[] = [
  {
    label: 'Textile',
    href: textileLibraryPath,
    children: [
      { label: 'Shop', href: textileLibraryPath },
      { label: 'Library', href: libraryPath },
    ],
  },
  {
    label: 'Collaborations',
    href: archivePath,
    children: [
      { label: 'Fashion', href: archivePath + '?category=fashion' },
      { label: 'Living', href: archivePath + '?category=living' },
    ],
  },
  {
    label: 'About',
    href: aboutPath,
    children: [
      { label: 'Process', href: processPath },
    ],
  },
]

export const footerNav: NavLink[] = [
  { label: 'Shop', href: textileLibraryPath },
  { label: 'Library', href: libraryPath },
  { label: 'Collaborations', href: archivePath },
  { label: 'About', href: aboutPath },
  { label: 'Process', href: processPath },
]
