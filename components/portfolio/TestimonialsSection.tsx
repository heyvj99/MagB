'use client'

import { useState } from 'react'
import { TestimonialCard, type TestimonialCardProps } from '@/components/ui/testimonial-card'
import { CoordinateTick } from '@/components/ui/coordinate-tick'
import { Reveal } from '@/components/ui/reveal'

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

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length)

  return (
    <section id="testimonials" className="bg-paper-dark">
      <div className="ds-container ds-section">
        <Reveal>
          <CoordinateTick index="05" label="Testimonials" className="mb-8" />
          <h2 className="ds-h2 text-ink m-0 mb-16">
            What the work<br />
            left behind.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <TestimonialCard {...TESTIMONIALS[active]} size="md" />
        </Reveal>

        <div className="flex items-center gap-6 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 ds-radius-full border border-ink-20 flex items-center justify-center font-body text-ink hover:border-gold hover:text-gold transition-colors duration-150 bg-transparent cursor-pointer"
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 ds-radius-full border-none cursor-pointer transition-all duration-150 ${
                  i === active ? 'bg-moss w-5' : 'bg-ink-20 w-2'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 ds-radius-full border border-ink-20 flex items-center justify-center font-body text-ink hover:border-gold hover:text-gold transition-colors duration-150 bg-transparent cursor-pointer"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
