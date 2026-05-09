export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink">
      {/* Big CTA */}
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20"
        style={{ paddingTop: 'clamp(80px, 12vw, 192px)', paddingBottom: 'clamp(64px, 8vw, 128px)' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-end mb-24">
          {/* Headline */}
          <div>
            <h2
              className="font-heading font-extrabold text-paper m-0"
              style={{
                fontSize: 'clamp(40px, 6vw, 80px)',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
              }}
            >
              The next<br />
              great thing<br />
              starts with a<br />
              conversation.
            </h2>
          </div>

          {/* Sub + actions */}
          <div>
            <p className="font-body text-paper/70 text-[17px] leading-[1.65] m-0 mb-10">
              Whether it's a product, a system, or an idea that doesn't have a name yet — let's find out what it is together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <a
                href="mailto:connect.heyvj@gmail.com"
                className="ds-btn ds-btn-primary whitespace-nowrap"
                style={{ background: 'var(--color-paper)', color: 'var(--color-ink)' }}
              >
                Start a conversation →
              </a>
              <span className="font-body text-paper/50 text-[14px] self-center">
                or write to connect.heyvj@gmail.com
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-paper/10 mb-16" />

        {/* Bottom grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-heading font-bold text-paper text-[18px] m-0 mb-2">VJ Wankhede</h3>
            <p className="font-body text-paper/50 text-[13px] m-0">Design Engineer. Occasional thinker.</p>
          </div>

          {/* Navigation */}
          <div>
            <div className="ds-mono text-paper/40 text-[10px] uppercase tracking-[0.08em] mb-4">Navigation</div>
            <div className="flex flex-col gap-3">
              {[['#work', 'Work'], ['#about', 'About'], ['#playground', 'Playground'], ['#contact', 'Contact']].map(
                ([href, label]) => (
                  <a key={href} href={href} className="font-body text-paper/70 text-[14px] no-underline hover:text-paper transition-colors duration-150">
                    {label}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div className="ds-mono text-paper/40 text-[10px] uppercase tracking-[0.08em] mb-4">Connect</div>
            <div className="flex flex-col gap-3">
              {[
                ['https://linkedin.com/in/heyvj', 'LinkedIn'],
                ['https://github.com/heyvj', 'GitHub'],
                ['https://www.heyvj.com', 'heyvj.com'],
              ].map(([href, label]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="font-body text-paper/70 text-[14px] no-underline hover:text-paper transition-colors duration-150">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="col-span-2 md:col-span-1 flex md:items-end">
            <p className="font-body text-paper/30 text-[12px] m-0">
              © 2025 Vijayalaxmi Wankhede.<br />All work is owned and original unless noted.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
