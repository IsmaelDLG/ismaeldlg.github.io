import { SectionTitle } from "../../components";
import { projects } from "./projects";

function ProjectIcon({ background, stroke, paths }) {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="12" fill={background} />
      {paths.map((d) => (
        <path
          key={d}
          d={d}
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

function ProjectCard({ name, url, description, stack, icon }) {
  return (
    <a
      href={url}
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-hover hover:bg-surface-hover sm:p-7"
    >
      <div className="flex items-center gap-4">
        <ProjectIcon {...icon} />
        <h3 className="flex-1 text-xl font-semibold leading-snug text-heading">{name}</h3>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M6 14 14 6M7.5 6H14v6.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="text-body">{description}</p>
      <p className="text-sm">{stack.join(", ")}</p>
    </a>
  );
}

export function Projects() {
  return (
    <section id="projects" className="flex scroll-mt-8 flex-col gap-6">
      <SectionTitle>Projects</SectionTitle>
      {projects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </section>
  );
}
