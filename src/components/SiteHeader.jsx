import Logo from './Logo'

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'FAQ', href: '#faq-headline' },
]

export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 pt-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[78rem] items-center justify-between gap-4">
        <a href="#top" aria-label="ApnaCart home" className="shrink-0">
          <Logo className="h-14 w-14 p-1 sm:h-16 sm:w-16 sm:p-1.5 md:h-[4.5rem] md:w-[4.5rem]" />
        </a>
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[0.78rem] tracking-[0.04em] text-[#b0b0b0] transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#book-demo"
            className="rounded-[2px] bg-[#f8f8f8] px-4 py-2 font-sans text-[0.72rem] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase"
          >
            Book Demo
          </a>
        </nav>
        <a
          href="#book-demo"
          className="rounded-[2px] bg-[#f8f8f8] px-3 py-1.5 font-sans text-[0.68rem] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase sm:hidden"
        >
          Demo
        </a>
      </div>
    </header>
  )
}
