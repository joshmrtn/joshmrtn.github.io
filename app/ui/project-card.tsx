import { Project } from '@/lib/projects';
import OptimizedImage from '@/app/ui/optimized-image';
import Link from 'next/link';

export default function ProjectCard({ project }: { project: Project }) {
  const cardTitle = (
    <h3 className="mb-4 text-2xl font-bold text-balance">{project.title}</h3>
  );
  const cardImage = project.thumbnail ? (
    <OptimizedImage src={project.thumbnail} alt={`${project.title} preview`} />
  ) : null;

  return (
    <article className="surface-raised flex h-full w-full flex-col gap-6 rounded bg-background px-3 py-5 shadow-md inset-shadow-sm shadow-shadow inset-shadow-highlight sm:px-6 sm:py-9">
      {/* Conditionally wrap title and image with Link if the slug is provided */}
      {project.slug ? (
        <Link href={`/projects/${project.slug}`}>{cardTitle}</Link>
      ) : (
        cardTitle
      )}
      {project.slug ? (
        <Link href={`/projects/${project.slug}`}>{cardImage}</Link>
      ) : (
        cardImage
      )}

      <div role="separator" className="h-px w-full bg-border-muted"></div>
      <p className="grow">{project.summary ?? ''}</p>

      {project.slug ? (
        <Link
          className="group mr-auto px-2 py-2 text-xl font-bold text-foreground text-shadow-shadow text-shadow-sm sm:py-5"
          href={`/projects/${project.slug}`}
        >
          Read More{' '}
          <span className="inline-block translate-x-1 transition-transform duration-500 ease-[cubic-bezier(.47,-0.62,.54,1.54)] group-hover:translate-x-2 group-hover:scale-x-110 group-hover:scale-y-90">
            ➜
          </span>
          <div
            aria-hidden="true"
            className="my-1 h-px w-px bg-border opacity-0 transition-[transform,width,opacity] duration-500 group-hover:w-full group-hover:translate-x-2 group-hover:scale-x-110 group-hover:opacity-100"
          ></div>
        </Link>
      ) : null}
      {project.liveUrl || project.repoUrl ? (
        <div className="cols-auto grid items-center justify-evenly justify-items-center-safe gap-7">
          {project.liveUrl ? (
            <PillButton href={project.liveUrl} text="Live Demo"></PillButton>
          ) : null}
          {project.repoUrl ? (
            <PillButton href={project.repoUrl} text="View Source"></PillButton>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function PillButton({ href, text }: { href: string; text: string }) {
  return (
    <a
      className="mx-auto flex w-[15ch] flex-col justify-evenly rounded-full bg-sprout-emphasis px-5 py-3 text-center font-bold text-nowrap shadow-2xs inset-shadow-2xs shadow-shadow inset-shadow-highlight-sprout transition-colors duration-300 hover:bg-sprout-muted hover:text-sprout-emphasis"
      href={href}
    >
      {text}
    </a>
  );
}
