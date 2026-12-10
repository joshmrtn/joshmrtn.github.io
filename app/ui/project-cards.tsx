import { Project } from '@/lib/projects';
import ProjectCard from '@/app/ui/project-card';

/** A responsive grid of ProjectCards  */
export default function ProjectCards({
  title,
  projects,
}: {
  /** The title of this collection of ProjectCards */
  title: string;
  /** Projects to display. */
  projects: Project[];
}) {
  // Early return - return nothing if cards is empty
  if (projects.length < 1) return null;

  return (
    <div
      className="surface mx-auto max-w-7xl rounded bg-background px-2 py-3
        text-foreground shadow-lg inset-shadow-sm shadow-shadow
        inset-shadow-highlight"
    >
      <h2 className="mr-auto mb-2 px-1 pt-2 pb-10 text-5xl font-bold sm:px-5">
        {title}
      </h2>
      <div
        className="grid w-full grid-cols-1 place-content-evenly justify-evenly
          justify-items-center gap-4 sm:grid-cols-2 sm:gap-8 md:grid-cols-3
          lg:grid-cols-4"
      >
        {projects.map((project) => {
          return (
            <ProjectCard
              project={project}
              key={project.title + '-' + project.slug}
            ></ProjectCard>
          );
        })}
      </div>
    </div>
  );
}
