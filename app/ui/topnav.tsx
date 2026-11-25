'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import ThemeChanger from '@/app/ui/theme-changer';

export default function TopNav() {
  const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Projects', href: '/projects' },
  ];
  const pathname = usePathname();
  return (
    <div className="m-2 mx-auto flex w-full max-w-lg flex-row items-center justify-between gap-2">
      {links.map((link) => {
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'mx-2 flex h-10 items-center rounded-md rounded-b-none px-2 py-3 text-sm transition-colors duration-500 ease-in-out',
              {
                'rounded-b-none border-b-2 border-primary-emphasis text-primary-emphasis':
                  pathname === link.href,
              }
            )}
          >
            {link.name}
          </Link>
        );
      })}
      <ThemeChanger />
    </div>
  );
}
