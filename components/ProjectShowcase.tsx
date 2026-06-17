import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectShowcase() {
  return (
    <section
      id="projects"
      className="px-6 py-20"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Selected Work
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Projects bridging secure engineering with operational workflows.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
