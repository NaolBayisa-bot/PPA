import Image from "next/image";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-deep-slate transition-colors hover:border-cyber-blue/30">
      <div className="relative aspect-video overflow-hidden bg-slate-black">
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-slate via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
          </div>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyber-blue/30 text-cyber-blue transition-colors hover:bg-cyber-blue hover:text-white"
              aria-label={`View ${project.title} project`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-cyber-blue/30 bg-slate-black px-3 py-1 font-mono text-xs text-cyber-blue"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
