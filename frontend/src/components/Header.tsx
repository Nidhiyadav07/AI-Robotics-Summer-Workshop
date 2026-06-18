export default function Header() {
  const navItems = [
    { label: 'Overview', href: '#overview' },
    { label: 'Curriculum', href: '#outcomes' },
    { label: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="hex-node flex h-8 w-8 items-center justify-center bg-ink">
            <span className="h-2 w-2 rounded-full bg-volt" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            kidrove
          </span>
        </a>

        <nav className="hidden items-center gap-8 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#enroll"
          className="rounded-full bg-ink px-5 py-2 font-display text-sm font-semibold text-paper transition-colors hover:bg-volt-dark"
        >
          Enroll Now
        </a>
      </div>
    </header>
  );
}
