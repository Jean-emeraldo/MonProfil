import Link from 'next/link';

const pages = [
  { id: 'skills', label: 'Compétences', href: '/competences' },
  { id: 'projects', label: 'Projets', href: '/projets' },
  { id: 'contact', label: 'Contact', href: '/contact' },
] as const;

export default function PageCarousel({ current }: { current: (typeof pages)[number]['id'] }) {
  const currentIndex = pages.findIndex((page) => page.id === current);
  const previous = pages[currentIndex - 1];
  const next = pages[currentIndex + 1];

  return (
    <nav
      aria-label="Navigation entre les pages du portfolio"
      className="border-y border-white/10 bg-[#0b0714]/80 px-4 py-7 sm:px-6"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        {previous ? (
          <Link
            href={previous.href}
            className="group flex min-w-0 items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <i className="ri-arrow-left-line transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span className="hidden sm:inline">{previous.label}</span>
            <span className="sm:hidden">Précédent</span>
          </Link>
        ) : (
          <span className="min-w-0 text-sm text-slate-600">Début</span>
        )}

        <div className="flex items-center gap-3" aria-label={`Page ${currentIndex + 1} sur ${pages.length}`}>
          <span className="text-xs font-semibold tabular-nums text-slate-400">
            {String(currentIndex + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            {pages.map((page, index) => (
              <Link
                key={page.id}
                href={page.href}
                aria-label={`Aller à la page ${page.label}`}
                aria-current={page.id === current ? 'page' : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  page.id === current
                    ? 'w-7 bg-violet-400'
                    : 'w-2.5 bg-[#34254f] hover:bg-slate-400'
                }`}
              >
                <span className="sr-only">{index + 1}</span>
              </Link>
            ))}
          </div>
        </div>

        {next ? (
          <Link
            href={next.href}
            className="group flex min-w-0 items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <span className="hidden sm:inline">{next.label}</span>
            <span className="sm:hidden">Suivant</span>
            <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        ) : (
          <span className="min-w-0 text-sm text-slate-600">Fin</span>
        )}
      </div>
    </nav>
  );
}
