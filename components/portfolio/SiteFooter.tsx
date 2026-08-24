export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink">
      <div
        className="ds-container"
        style={{ paddingTop: 'var(--space-96)', paddingBottom: 'var(--space-64)' }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 items-end mb-24"
          style={{ gap: 'var(--space-40)' }}
        >
          <div>
            <h2 className="ds-h1 text-paper m-0">
              The next<br />
              great thing<br />
              starts with a<br />
              conversation.
            </h2>
          </div>

          <div>
            <p className="ds-lead text-paper/70 m-0 mb-10">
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
              <span className="ds-small text-paper/50 self-center">
                or write to connect.heyvj@gmail.com
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-paper/10 mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-heading font-medium text-paper ds-h5 m-0 mb-2">VJ Wankhede</h3>
            <p className="ds-small text-paper/50 m-0">Design Engineer.</p>
          </div>

          <div>
            <div className="ds-mono font-light text-paper/40 text-[10px] uppercase tracking-[0.08em] mb-4">Navigation</div>
            <div className="flex flex-col gap-3">
              {[['#work', 'Work'], ['#about', 'About'], ['#playground', 'Playground'], ['#contact', 'Contact']].map(
                ([href, label]) => (
                  <a key={href} href={href} className="ds-small text-paper/70 no-underline hover:text-paper transition-colors duration-150">
                    {label}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <div className="ds-mono font-light text-paper/40 text-[10px] uppercase tracking-[0.08em] mb-4">Connect</div>
            <div className="flex flex-col gap-3">
              {[
                ['https://linkedin.com/in/heyvj', 'LinkedIn'],
                ['https://github.com/heyvj', 'GitHub'],
                ['https://www.heyvj.com', 'heyvj.com'],
              ].map(([href, label]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="ds-small text-paper/70 no-underline hover:text-paper transition-colors duration-150">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-2 md:col-span-1 flex md:items-end">
            <p className="ds-xs text-paper/30 m-0">
              © 2025 Vijayalaxmi Wankhede.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
