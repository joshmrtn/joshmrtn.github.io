/**
 * The 'Josh Martin' link that goes into the header and footer areas.
 *
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function IconName() {
  // Fun little decorative hover effect on my name. Each letter gets its
  // own hover transition.
  const nameClassName =
    'transition-[color,text-shadow] duration-5000 hover:text-primary-emphasis ease-in-out hover:transition-[color,text-shadow] hover:duration-300 hover:text-shadow-lg/50 hover:text-shadow-primary-emphasis';

  const name = 'Josh Martin';
  const nameArray = [...name];

  const pathname = usePathname();
  return (
    <div
      className="col-span-1 flex flex-col justify-end-safe text-2xl
        tracking-tight"
    >
      <Link
        href="/"
        onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="font-bold text-sprout-emphasis"
      >
        {nameArray.map((char) => {
          return (
            <span key={char} className={nameClassName}>
              {char}
            </span>
          );
        })}
      </Link>
    </div>
  );
}
