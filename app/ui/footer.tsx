'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeChanger from '@/app/ui/theme-changer';
import IconName from '@/app/ui/icon-name';
import { LINKEDIN_URL } from '@/lib/links';

export default function Footer() {
  const internalLinks = [
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Projects', href: '/projects' },
    { name: 'Privacy', href: '/privacy' },
  ];
  const externalLinks = [
    { name: 'GitHub', href: 'https://github.com/joshmrtn' },
    { name: 'LinkedIn', href: LINKEDIN_URL },
  ];
  const pathname = usePathname();

  return (
    <footer
      className="mt-10 flex flex-col gap-5 border-t border-border px-5 py-10
        pt-15 sm:mt-20"
    >
      <IconName></IconName>
      <div
        aria-hidden="true"
        className="h-px self-stretch bg-border-muted"
      ></div>
      <div className="flex flex-col flex-wrap gap-5 md:flex-row md:gap-20">
        <div className="mt-1 flex flex-row flex-wrap gap-3 md:flex-col">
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
        <div
          aria-hidden="true"
          className="h-px w-full bg-border-muted md:h-auto md:w-px
            md:self-stretch"
        ></div>
        <div className="px-1 py-2">
          <ThemeChanger></ThemeChanger>
        </div>
      </div>
      <p className="mt-5 text-xs text-fg-neutral">
        &copy; 2026 Josh Martin. All rights reserved.
      </p>
    </footer>
  );
}
