const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="absolute inset-x-6 top-0 z-20 flex flex-wrap items-center justify-between gap-x-6 pt-7 text-heading">
      <a href="#top" className="inline-flex min-h-[44px] items-center font-semibold hover:text-mint">
        Ismael de la Gracia
      </a>
      <nav aria-label="Main" className="flex flex-wrap gap-x-6 text-[15px]">
        {links.map(({ href, label }) => (
          <a key={href} href={href} className="inline-flex min-h-[44px] items-center hover:text-mint">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
