'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import ThemeChanger from '@/app/ui/theme-changer';
import { useEffect, useState } from 'react';
import IconName from './icon-name';

export default function TopNav() {
  const links = [
    // { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Projects', href: '/projects' },
  ];

  const pathname = usePathname();

  // Handle open/close state of the hamburger menu.
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen((prevState) => !prevState);
  };

  // Pressing ESC should close the NavBar if it is open.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Cleanup listener when the component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <header
      className="mx-5 my-1 grid max-w-3xl grid-cols-[1fr_2rem_2rem] flex-row
        items-baseline justify-end-safe gap-2 self-stretch px-2 py-3 sm:mx-auto
        sm:grid-cols-4 sm:gap-15 sm:px-5"
    >
      <IconName />
      <div className="col-span-1 self-center justify-self-end sm:hidden">
        <ThemeChanger />
      </div>
      <div className="col-span-1 self-center justify-self-end sm:hidden">
        <HamburgerMenuToggler open={open} toggle={toggle} />
      </div>

      <nav
        id="mainNav"
        className="col-span-3 sm:col-span-2 sm:col-start-2 sm:row-start-1"
      >
        <HamburgerMenuCollapse open={open}>
          <div
            aria-hidden="true"
            className="h-px self-stretch bg-border-muted sm:opacity-0"
          ></div>
          <ul
            className="mr-auto ml-2 flex flex-col sm:mx-auto sm:flex-row
              sm:justify-around sm:gap-1 sm:align-bottom"
          >
            {links.map((link) => {
              return (
                <li key={link.name} className="inline-block">
                  <Link
                    href={link.href}
                    className={clsx(
                      `mx-2 flex h-10 items-end-safe rounded-md rounded-b-none
                      px-2 align-middle text-lg transition-colors duration-500
                      ease-in-out sm:text-sm`,
                      pathname === link.href
                        ? `text-primary-emphasis underline
                          decoration-primary-emphasis decoration-solid
                          decoration-2 underline-offset-8 sm:rounded-b-none
                          sm:border-b-2 sm:border-primary-emphasis
                          sm:no-underline`
                        : 'hover:text-sprout-emphasis'
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </HamburgerMenuCollapse>
      </nav>
      {/* This theme changer button is only for desktop */}
      <div className="col-span-1 hidden self-center justify-self-end sm:block">
        <ThemeChanger />
      </div>
    </header>
  );
}

/** The button allowing the user to toggle the open state of the menu */
function HamburgerMenuToggler({
  open,
  toggle,
}: {
  open: boolean;
  toggle: () => void;
}) {
  return (
    <button
      type="button"
      className="h-5 w-5 justify-center text-center text-3xl text-foreground
        focus:shadow sm:hidden"
      onClick={toggle}
      aria-expanded={open}
      aria-label="Menu"
      aria-controls="mainNav"
    >
      &#8801;
    </button>
  );
}

function HamburgerMenuCollapse({
  children,
  open,
}: {
  children: React.ReactNode;
  open: boolean;
}) {
  return (
    <div
      className={clsx(
        `grid transition-[grid-template-rows,opacity,visibility] duration-200
        ease-in-out sm:grid-rows-[1fr] sm:opacity-100 sm:transition-none`,
        open
          ? 'grid-rows-[1fr] opacity-100'
          : `pointer-events-none invisible grid-rows-[0fr] opacity-0
            sm:pointer-events-auto sm:visible`
      )}
    >
      <div className="min-h-0 overflow-hidden sm:overflow-visible">
        {children}
      </div>
    </div>
  );
}
