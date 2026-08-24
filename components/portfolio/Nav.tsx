'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

export interface NavLink {
  href: string
  label: string
}

export interface NavProps {
  logo?: string
  logoHref?: string
  links?: NavLink[]
  ctaLabel?: string
  ctaHref?: string
}

const DEFAULT_LINKS: NavLink[] = [
  { href: '#work',       label: 'Projects' },
  { href: '#playground', label: 'AI Playground' },
  { href: '/resume.pdf', label: 'Resume' },
]

export function Nav({
  logo     = 'VJ Wankhede',
  logoHref = '#hero',
  links    = DEFAULT_LINKS,
  ctaLabel = 'Get in touch →',
  ctaHref  = '#contact',
}: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY

      // Near the top — always show, keep hero (transparent) look
      if (currentScrollY <= 50) {
        setVisible(true)
        setScrolled(false)
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down — slide up as-is; do NOT flip colors first
        setVisible(false)
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up mid-page — slide in with solid background for contrast
        setVisible(true)
        setScrolled(true)
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const linkClass = scrolled
    ? 'text-ink hover:text-gold'
    : 'text-paper/80 hover:text-paper'

  const headerVisible = visible || menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 will-change-transform ${
        headerVisible
          ? 'translate-y-0 transition-transform duration-200 ease-out'
          : '-translate-y-full transition-transform duration-300 ease-in'
      } ${
        scrolled
          ? 'bg-paper/92 backdrop-blur-md shadow-sm border-b border-ink-20'
          : 'bg-transparent'
      }`}
    >
      <div
        className="ds-container"
        style={{ paddingBlock: 'var(--space-16)' }}
      >
        {/* Minimal bar — logo left, nav + CTA grouped right */}
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href={logoHref}
            className={`font-heading text-[17px] font-medium tracking-[0.006em] no-underline transition-colors duration-150 shrink-0 ${
              scrolled ? 'text-ink' : 'text-paper'
            }`}
          >
            {logo}
          </a>

          {/* Desktop — links + CTA aligned right */}
          <div className="hidden md:flex items-center gap-8">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-8 list-none m-0 p-0">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className={`font-body ds-body no-underline relative transition-colors duration-150 group ${linkClass}`}
                    >
                      {label}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-250 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Button
              variant="magb-primary"
              size="pill-sm"
              className={
                scrolled
                  ? 'bg-ink text-paper hover:bg-gold'
                  : 'bg-paper/10 text-paper border border-paper/30 hover:bg-gold hover:border-gold'
              }
              onClick={() => { window.location.href = ctaHref }}
            >
              {ctaLabel}
            </Button>
          </div>

          {/* Mobile — menu toggle */}
          <div className="flex items-center justify-end md:hidden">
            <button
              type="button"
              className="md:hidden flex flex-col gap-[6px] p-2 bg-transparent border-none cursor-pointer"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={`block w-6 h-[2px] transition-all duration-150 ${
                  scrolled ? 'bg-ink' : 'bg-paper'
                } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`block w-6 h-[2px] transition-all duration-150 ${
                  scrolled ? 'bg-ink' : 'bg-paper'
                } ${menuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-6 h-[2px] transition-all duration-150 ${
                  scrolled ? 'bg-ink' : 'bg-paper'
                } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-ink-20 bg-paper shadow-md"
          style={{ padding: 'var(--space-24) var(--gutter-mobile)' }}
        >
          <ul className="flex flex-col gap-5 list-none m-0 p-0">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="ds-body text-ink no-underline hover:text-gold transition-colors duration-150 block"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-ink-20">
              <a
                href={ctaHref}
                onClick={() => setMenuOpen(false)}
                className="ds-btn ds-btn-primary inline-block"
              >
                {ctaLabel}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
