const links = [
  { name: 'Colección', href: '#collection' },
  { name: 'Novedades', href: '#news' },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-bg-tertiary text-neutral-text py-16">
      <div className="max-w-[85%] mx-auto">
        <div className="bg-neutral-bg-secondary p-8 rounded-2xl mb-12 flex flex-col md:flex-row md:justify-between gap-8">
          <div>
            <div className="text-2xl font-bold uppercase tracking-tighter mb-4">
              Orchid <span className="text-accent-orange">Club</span>
            </div>
            <p className="text-sm text-neutral-text-secondary">
              Elevando tu experiencia con diseños premium, comodidad y exclusividad.
            </p>
          </div>
          <nav className="flex gap-6">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="py-3 text-sm hover:text-accent-orange transition-colors">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
        <div className="rounded-inv bg-neutral-bg p-4">
          <p className="text-xs text-neutral-text-secondary">
            {new Date().getFullYear()} Orchid Club. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
