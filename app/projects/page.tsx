import type { Metadata } from 'next';
import { getAllProjects } from '@/lib/projects';
import ProjectCards from '@/app/ui/project-cards';

export const metadata: Metadata = {
  title: 'Projects',
};

export default async function Page() {
  const projects = await getAllProjects();

  return (
    <main className="mx-auto flex grow flex-col gap-6">
      <ProjectCards
        title="Featured Projects"
        projects={projects.filter((project) => project.featured)}
      />
      <ProjectCards
        title="Other Projects"
        projects={projects.filter((project) => !project.featured)}
      />
    </main>
  );
}
