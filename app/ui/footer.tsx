'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const internalLinks = [
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Projects', href: '/projects' },
  ];
  const externalLinks = [
    { name: 'GitHub', href: 'https://github.com/joshmrtn' },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/josh-martin-817a282b7',
    },
  ];
  const pathname = usePathname();

  return (
    <footer
      className="mt-10 flex flex-col gap-5 border-t border-border px-5 py-10
        pt-15 sm:mt-20"
    >
      <Link
        href="/"
        onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="mb-5 text-xl font-bold text-sprout-emphasis transition-all
          duration-200 hover:text-primary-emphasis"
      >
        Josh Martin
      </Link>
      <div
        aria-hidden="true"
        className="h-px self-stretch bg-border-muted"
      ></div>
      <div className="flex flex-col flex-wrap gap-5 md:flex-row md:gap-20">
        <div className="mt-1 flex flex-row gap-3 md:flex-col">
          {internalLinks.map((link) => {
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (pathname === link.href) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="px-1 py-1 text-lg tracking-tight text-fg-neutral
                  transition-all duration-300 hover:text-foreground
                  hover:text-shadow-2xs hover:text-shadow-neutral-emphasis/30"
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <div
          aria-hidden="true"
          className="h-px w-full bg-border-muted md:h-auto md:w-px
            md:self-stretch"
        ></div>
        <div className="mt-1 flex flex-row gap-3 md:flex-col">
          {externalLinks.map((link) => {
            return (
              <a
                key={link.name}
                href={link.href}
                className="px-1 py-1 text-lg tracking-tight text-fg-neutral
                  transition-all duration-300 hover:text-foreground
                  hover:text-shadow-2xs hover:text-shadow-neutral-emphasis/30"
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
      <p className="mt-5 text-xs text-fg-neutral">
        &copy; 2026 Josh Martin. All rights reserved
      </p>
    </footer>
  );
}
