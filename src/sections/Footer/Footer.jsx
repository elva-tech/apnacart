const COLUMNS = [
  {
    title: 'ApnaCart',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Contact', href: '#book-demo' },
    ],
  },
  {
    title: 'ELVA Technologies',
    links: [{ label: 'About ELVA', href: 'https://www.elvatech.in/', external: true }],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms', href: '#terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#050505] px-5 pb-10 pt-14 sm:px-8 lg:px-12">
      <div className="mx-auto grid w-full max-w-[64rem] gap-10 sm:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.24em] text-[#6b7280]">
              {col.title}
            </p>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="font-sans text-[0.88rem] text-[#a0a6b0] transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 w-full max-w-[64rem] border-t border-white/[0.06] pt-6">
        <p className="font-sans text-[0.78rem] text-[#6b7280]">
          © 2026 ELVA Technologies. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
