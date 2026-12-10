import type { Metadata } from 'next';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';
import PillButton from '@/app/ui/pill-button';

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Gather the project slugs of all the projects that
// Next needs to generate pages for
export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Since we're doing a static export we need to set dynamicParams to false.
export const dynamicParams = false;

// Generate the page's metadata from the project information
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  return {
    title: project.title,
    description: project.summary,
  };
}

// Import and render the MDX
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  const { default: MDXContent } = await import(
    `@/content/projects/${slug}/index.mdx`
  );

  return (
    <main className="m-2 flex grow flex-col gap-5">
      <header className="mx-auto max-w-2xl">
        <h1
          className="mb-4 flex flex-col gap-2 text-center leading-tight
            text-balance"
        >
          <span className="mb-2 text-5xl font-bold tracking-tight">
            {project.title}
          </span>
          {project.subtitle ? (
            <span className="mb-3 font-medium opacity-90">
              {project.subtitle}
            </span>
          ) : null}
        </h1>
        <div
          className="mx-auto flex max-w-xl flex-row flex-wrap justify-between
            gap-4"
        >
          {project.liveUrl ? (
            <PillButton href={project.liveUrl} text="Live Demo" />
          ) : null}
          {project.repoUrl ? (
            <PillButton href={project.repoUrl} text="Source Code" />
          ) : null}
        </div>
      </header>
      <article
        className="surface color-foreground mx-auto rounded bg-background px-2
          py-3 shadow-xl inset-shadow-sm shadow-shadow inset-shadow-highlight
          sm:px-9"
      >
        <div className="max-w-prose">
          <MDXContent />
        </div>
      </article>
    </main>
  );
}
