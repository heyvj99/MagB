'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

// ── Types ─────────────────────────────────────────────────────────────────────

export interface NavLink {
  href: string
  label: string
}

export interface NavProps {
  /** Logo text — defaults to "VJ Wankhede" */
  logo?: string
  /** Href for the logo link — defaults to "#hero" */
  logoHref?: string
  /**
   * Desktop + mobile navigation links.
   * Defaults to Work, About, Playground.
   */
  links?: NavLink[]
  /** CTA button label — defaults to "Get in touch →" */
  ctaLabel?: string
  /** CTA button href — defaults to "#contact" */
  ctaHref?: string
}

// ── Defaults ──────────────────────────────────────────────────────────────────

const DEFAULT_LINKS: NavLink[] = [
  { href: '#work',       label: 'Work' },
  { href: '#about',      label: 'About' },
  { href: '#playground', label: 'Playground' },
]

// ── Component ─────────────────────────────────────────────────────────────────

export function Nav({
  logo     = 'VJ Wankhede',
  logoHref = '#hero',
  links    = DEFAULT_LINKS,
  ctaLabel = 'Get in touch →',
  ctaHref  = '#contact',
}: NavProps) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  // Track scroll position to swap between transparent and frosted-glass styles
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-20 py-5 md:py-6 transition-all duration-300 ${
        scrolled
          ? 'bg-paper/92 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* ── Logo ── */}
      <a
        href={logoHref}
        className={`font-heading text-[17px] font-bold tracking-[-0.02em] no-underline transition-colors duration-150 ${
          scrolled ? 'text-ink' : 'text-paper'
        }`}
      >
        {logo}
      </a>

      {/* ── Desktop links ── */}
      <div className="hidden md:flex gap-12">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`font-body text-[16px] no-underline relative transition-colors duration-150 group ${
              scrolled ? 'text-ink hover:text-signal' : 'text-paper/80 hover:text-paper'
            }`}
          >
            {label}
            {/* Animated underline — grows from left on hover */}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-signal transition-all duration-250 group-hover:w-full" />
          </a>
        ))}
      </div>

      {/* ── Desktop CTA button ── */}
      {/* Uses the MagB pill shape — swaps between transparent (on dark hero) and ink-filled (on light bg) */}
      <Button
        variant="magb-primary"
        size="pill-sm"
        className={`hidden md:inline-flex ${
          scrolled
            ? 'bg-ink text-paper hover:bg-signal'
            : 'bg-paper/10 text-paper border border-paper/30 hover:bg-signal hover:border-signal'
        }`}
        onClick={() => { window.location.href = ctaHref }}
      >
        {ctaLabel}
      </Button>

      {/* ── Mobile hamburger toggle ── */}
      <button
        className="md:hidden flex flex-col gap-[6px] p-2 bg-transparent border-none cursor-pointer"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {/* Three bars animate into an X when menu is open */}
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

      {/* ── Mobile drawer ── */}
      {/* Full-width dropdown — includes all nav links plus a standalone contact link */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-paper shadow-md flex flex-col py-6 px-8 gap-5 md:hidden">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-[16px] text-ink no-underline hover:text-signal transition-colors duration-150"
            >
              {label}
            </a>
          ))}
          {/* Contact always appears in mobile menu */}
          <a
            href={ctaHref}
            onClick={() => setMenuOpen(false)}
            className="font-body text-[16px] text-ink no-underline hover:text-signal transition-colors duration-150"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  )
}
