import type { Metadata } from 'next';
import Link from 'next/link';
import OptimizedImage from '../ui/optimized-image';
import selfPortrait from './self-portrait.jpg';

export const metadata: Metadata = {
  title: 'About',
};

export default function Page() {
  return (
    <main
      className="mx-auto my-2 flex max-w-6xl grow flex-col gap-2 bg-background
        text-foreground sm:gap-8"
    >
      <div
        className="surface grid grid-cols-1 gap-2 bg-background py-2
          text-foreground shadow-md inset-shadow-sm shadow-shadow
          inset-shadow-highlight sm:grid-cols-2 sm:rounded sm:py-8"
      >
        {/* About banner (Hero) area: Greeting, elevator pitch, and portrait. */}
        <div className="flex flex-col gap-2 px-2 py-1 sm:px-4">
          <h1 className="mb-5 pt-5 text-6xl tracking-tighter">Hi, I'm Josh</h1>
          <p className="grow px-2 text-2xl text-balance">
            I am a full-stack developer currently available for freelance web
            development work.
          </p>
          <Link
            className="group mr-auto px-2 py-2 text-xl text-sprout-text
              text-shadow-shadow text-shadow-sm sm:py-5"
            href="/contact"
          >
            Let's get in touch{' '}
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
        <OptimizedImage
          className="mask-t-from-75% mask-t-to-90% sm:mask-t-from-100%
            sm:mask-t-to-100% sm:mask-l-from-70% sm:mask-l-to-90%"
          src={selfPortrait}
          alt="Josh Martin, smiling"
        />
      </div>
      {/* Short version of how I went from customer service -> operations -> manufacturing -> CS -> Now*/}
      {/* TODO: replace the placeholder text */}
      <div
        className="surface-raised mx-1 flex flex-col gap-1 rounded bg-background
          px-2 py-3 text-base/8 text-foreground shadow-md inset-shadow-sm
          shadow-shadow inset-shadow-highlight sm:mx-2 sm:px-8 sm:py-10"
      >
        <div className="mx-auto flex max-w-prose flex-col gap-4">
          <p
            className="first-letter:float-left first-letter:mr-2
              first-letter:text-7xl first-letter:[initial-letter:3]"
          >
            My story starts with lorem ipsum dolor sit, amet consectetur
            adipisicing elit. Eligendi, suscipit dolores. Eum hic commodi, alias
            ea, ad dicta neque at, vel laudantium sunt animi natus iste! Ab,
            numquam ad. Ex. Lorem ipsum dolor sit amet, consectetur adipisicing
            elit. Deserunt itaque quidem est repellat at eligendi nam maiores
            veniam, tenetur aliquid eaque tempore distinctio, sed tempora id,
            beatae aperiam quis obcaecati!
          </p>
          <p>
            This is just placeholder text for now. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Sed repellat amet fuga possimus facere
            quibusdam placeat optio id alias aspernatur sapiente eum, nemo a
            dolor dolorem dignissimos, quo veritatis. Reprehenderit! And that's
            how I ended up developing websites!
          </p>
        </div>
      </div>
      {/* How I work */}
      <div
        className="surface rounded bg-background px-2 py-4 text-foreground
          shadow-md inset-shadow-sm shadow-shadow inset-shadow-highlight sm:px-8
          sm:py-10"
      >
        <div className="mx-auto max-w-prose">
          <h2 className="mb-4 text-2xl">How I work</h2>
          <div className="flex flex-col gap-4 text-base/8">
            <p>
              I build it and it's yours. No lock-in, and I can't run away with
              the keys because the access remains yours. You delegate access to
              me and I build and configure your site.
            </p>
            <p>
              I write a handoff document as I work, so you'll always have the
              information you need to access your site and external tools.
            </p>
            {/* TODO: I mention CMS here but I'll need to define it for non-nerds. Maybe a hover tooltip?*/}
            <p>
              I'll set up a CMS so you can change your site's content whenever
              you want. No need to call me in six months when your pricing
              changes - an easy-to-use system lets you make changes yourself.
            </p>
            <p>
              We'll discuss roles and responsibilities before anything gets
              built or any money changes hands so there are no surprises halfway
              through.
            </p>
          </div>
        </div>
      </div>
      {/* Fun fact cards
      Highlight little things that don't really fit into the "story" above.*/}
      <FunFactGrid title="More About Me">
        <FunFactCard title="Recent Graduate">
          <p>I graduated with my B.S. Computer Science from WGU in 2026!</p>
        </FunFactCard>

        <FunFactCard title="Salem Local">
          <p>I've been a Salem resident for about 3 years.</p>
          <p>
            It's a <em>very</em> lively place during Spooky Season!
          </p>
        </FunFactCard>

        <FunFactCard title="Ops Background">
          <p>
            I know firsthand that it takes a lot of hard work to run a business,
            and you probably don't have a lot of spare time. My goal is to make
            things easier for you <em>and</em> your customers.
          </p>
        </FunFactCard>

        <FunFactCard title="Current Hobby: Chainmaille">
          <p>
            Recently, I got into making chainmaille after my wife asked me to
            make her a capelet for a Halloween party!
          </p>
        </FunFactCard>

        <FunFactCard title="What I Value">
          <p>
            I prefer simple tools owned outright over subscriptions and lock-in.
          </p>
        </FunFactCard>
      </FunFactGrid>
      {/* Add another contact link at the end that can't be missed */}
      <div
        className="surface w-100% flex bg-background p-3 text-foreground
          shadow-md inset-shadow-sm shadow-shadow inset-shadow-highlight
          sm:p-10"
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
          <div className="mr-auto text-sprout-text">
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
    </main>
  );
}

function FunFactCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className="surface-raised color-foreground aspect-video rounded
        bg-background p-2 shadow-md inset-shadow-sm shadow-shadow
        inset-shadow-highlight sm:aspect-square sm:rounded-lg sm:p-6"
    >
      <h3 className="mb-6 text-3xl tracking-tight">{title}</h3>
      <div className="text-balanc flex flex-col gap-2 text-xl/8">
        {children}
      </div>
    </article>
  );
}

function FunFactGrid({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="surface rounded bg-background px-2 py-5 text-foreground
        shadow-md inset-shadow-sm shadow-shadow inset-shadow-highlight sm:px-5"
    >
      {title ? (
        <h2 className="mx-1 mt-2 mb-5 text-4xl tracking-tight">{title}</h2>
      ) : null}
      <div
        className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3
          sm:gap-6"
      >
        {children}
      </div>
    </div>
  );
}
