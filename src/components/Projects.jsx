import { useState } from "react";
import Rich from "../lib/Rich";
import ProjectCard from "./ProjectCard";

function Projects({ projects, isLoading, error, eyebrow, heading, subtitle }) {
  const [activeCategory, setActiveCategory] = useState("All");

  // Build the filter buttons from the categories typed in Sanity
  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];

  const visible =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
          {eyebrow}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="whitespace-pre-line font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <Rich text={heading} />
          </h2>
          {subtitle && (
            <p className="max-w-sm whitespace-pre-line text-sm leading-relaxed text-slate-500 md:ml-auto">
              {subtitle}
            </p>
          )}
        </div>

        {categories.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-medium transition ${
                  activeCategory === category
                    ? "border-sky-400/40 bg-sky-400/15 text-sky-200"
                    : "border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {isLoading && <p className="mt-12 text-slate-500">Loading projects...</p>}

        {error && (
          <p className="mt-12 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-red-300">
            Sorry, the projects could not be loaded. ({error})
          </p>
        )}

        {!isLoading && !error && projects.length === 0 && (
          <p className="mt-12 text-slate-500">No projects yet. Check back soon!</p>
        )}

        {!isLoading && !error && visible.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                number={String(projects.indexOf(project) + 1).padStart(2, "0")}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;