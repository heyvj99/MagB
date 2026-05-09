'use client'

import { useState } from 'react'
import { TestimonialCard, type TestimonialCardProps } from '@/components/ui/testimonial-card'

// ── Testimonial data ───────────────────────────────────────────────────────────
// Add, remove, or reorder entries here — the carousel adapts automatically.

const TESTIMONIALS: Omit<TestimonialCardProps, 'size'>[] = [
  {
    text: "VJ brings something rare — the ability to see a design problem clearly and immediately know which part of it is worth solving. Working with her on Flexify changed how I think about AI UX.",
    name: 'Placeholder Name',
    role: 'Co-founder, Flexify.AI',
  },
  {
    text: "She designed a system that didn't just solve today's problems — it gave us the language to solve problems we hadn't hit yet. That kind of forward-thinking is uncommon at any level.",
    name: 'Placeholder Name',
    role: 'Engineering Lead, Moraa',
  },
  {
    text: "I've worked with designers who are talented, and engineers who are sharp. Rarely both. VJ makes the hard thing look considered and the complex thing feel simple.",
    name: 'Placeholder Name',
    role: 'Design Director',
  },
]

// ── Section ───────────────────────────────────────────────────────────────────

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  // Wrap-around navigation helpers
  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length)

  return (
    <section className="bg-paper-dark">
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20"
        style={{ paddingTop: 'clamp(80px, 10vw, 160px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
      >
        {/* Section label */}
        <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.08em] mb-8">
          05 / Testimonials
        </div>

        <h2
          className="font-heading font-bold text-ink m-0 mb-16"
          style={{ fontSize: 'clamp(28px, 4vw, 49px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
        >
          What the work<br />
          left behind.
        </h2>

        {/* Active testimonial — md size for the carousel card */}
        <TestimonialCard
          {...TESTIMONIALS[active]}
          size="md"
        />

        {/* Carousel controls — prev arrow, dot indicators, next arrow */}
        <div className="flex items-center gap-6 mt-8">

          {/* Previous button */}
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-ink-20 flex items-center justify-center font-body text-ink hover:border-signal hover:text-signal transition-colors duration-150 bg-transparent cursor-pointer"
            aria-label="Previous testimonial"
          >
            ←
          </button>

          {/* Dot indicators — active dot stretches wider to signal position */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full border-none cursor-pointer transition-all duration-150 ${
                  i === active ? 'bg-signal w-5' : 'bg-ink-20 w-2'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-ink-20 flex items-center justify-center font-body text-ink hover:border-signal hover:text-signal transition-colors duration-150 bg-transparent cursor-pointer"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
