import portrait from './portrait.png';
import OptimizedImage from '@/app/ui/optimized-image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex grow flex-col gap-10 bg-background text-foreground">
      <Hero />
      <Featured />
      <HowItWorks />
      <AboutTeaser />
      <BottomCallToAction />
    </main>
  );
}

/** Introduction, short blurb, portrait, and a call to action */
function Hero() {
  return (
    <div
      className="surface-raised mx-auto flex max-w-4xl flex-col gap-5 rounded
        bg-background px-1 py-8 text-foreground shadow-md inset-shadow-sm
        shadow-shadow inset-shadow-highlight sm:flex-row"
    >
      <div className="flex flex-col gap-4 px-2 py-2">
        <h1 className="mb-4 text-6xl tracking-tight text-balance">
          Let me build your website
        </h1>
        <p className="text-xl/8">
          Your website is one of the first things your clients see. I can help
          you put your best foot forward.
        </p>

        <Link
          className="group mr-auto px-2 pt-3 text-xl text-sprout-emphasis
            text-shadow-shadow text-shadow-sm sm:py-5"
          href="/contact"
        >
          Lets get started{' '}
          <span
            className="inline-block translate-x-1 transition-transform
              duration-500 ease-[cubic-bezier(.47,-0.62,.54,1.54)]
              group-hover:translate-x-2 group-hover:scale-x-110
              group-hover:scale-y-90"
          >
            ➜
          </span>
          <div
            aria-hidden="true"
            className="my-1 h-px w-px bg-border opacity-0
              transition-[transform,width,opacity] duration-500
              group-hover:w-full group-hover:translate-x-2
              group-hover:scale-x-110 group-hover:opacity-100"
          ></div>
        </Link>
      </div>
      <div>
        <OptimizedImage src={portrait} alt="Josh Martin"></OptimizedImage>
      </div>
    </div>
  );
}

/** A highlighted or featured piece I want people to see, such as a featured project or demo */
function Featured() {
  return null; // TODO: Remove this line when I have something ready to feature.
  // return (
  //   <div
  //     className="surface rounded bg-background px-1 py-1 text-foreground
  //       shadow-xl inset-shadow-sm shadow-shadow inset-shadow-highlight sm:px-8
  //       sm:py-3"
  //   >
  //     <div className="flex flex-row gap-8">
  //       <h2 className="text-4xl tracking-tight text-balance"></h2>
  //       <p>
  //         Something cool would go here, along with a screenshot and a link to
  //         learn more. I don't have anything to feature just yet so this is just
  //         placeholder content.
  //       </p>
  //     </div>
  //   </div>
  // );
}

/** Explain my process (briefly) - what a client can expect */
function HowItWorks() {
  return null; // TODO remove this when the 'how it works' section is done.
  // return (
  //   <div>
  //     <p>todo: how it works. Short explanation of my process</p>
  //     <p>This should be a short version of what's on my About page</p>
  //   </div>
  // );
}

function AboutTeaser() {
  return null; // TODO remove this when the About teaser is done.
  // return (
  //   <div>
  //     <p>
  //       todo: about teaser. A short version of my about page with a link to it
  //       for more.
  //     </p>
  //   </div>
  // );
}

function BottomCallToAction() {
  return (
    <div
      className="surface w-100% flex bg-background p-3 text-foreground shadow-md
        inset-shadow-sm shadow-shadow inset-shadow-highlight sm:p-10"
    >
      <Link
        className="surface-raised group mx-auto flex flex-col gap-5 rounded-md
          bg-background px-5 py-3 text-3xl shadow-md inset-shadow-xs
          shadow-shadow inset-shadow-highlight transition duration-2000
          ease-in-out text-shadow-shadow text-shadow-sm
          hover:bg-neutral-emphasis hover:shadow-2xl hover:inset-shadow-sm
          sm:rounded-xl sm:px-10 sm:py-6"
        href="/contact"
      >
        <h2 className="text-5xl tracking-tight text-foreground">
          Let's work together
        </h2>
        <div className="mr-auto text-sprout-emphasis">
          Contact Me{' '}
          <span
            className="inline-block translate-x-1 transition-transform
              duration-500 ease-[cubic-bezier(.47,-0.62,.54,1.54)]
              group-hover:translate-x-2 group-hover:scale-x-110
              group-hover:scale-y-90"
          >
            ➜
          </span>
          <div
            aria-hidden="true"
            className="my-1 h-px w-px bg-border opacity-0
              transition-[transform,width,opacity] duration-500
              group-hover:w-full group-hover:translate-x-2
              group-hover:scale-x-110 group-hover:opacity-100"
          ></div>
        </div>
      </Link>
    </div>
  );
}
