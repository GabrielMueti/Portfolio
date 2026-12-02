const fallbackBars = [40, 70, 50, 90, 60, 100, 75];

function ProjectCard({ project, number }) {
  const { title, description, tags = [], image, liveLink, category, metricValue, metricLabel } = project;

  return (
    <article className="glass group flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-sky-400/30">
      {/* Visual area */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-sky-400/10 to-indigo-500/10">
        <span className="absolute left-5 top-4 z-10 text-[11px] font-medium text-slate-500">
          {number}
        </span>

        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full items-end justify-center gap-3 px-10 pb-6">
            {fallbackBars.map((height, i) => (
              <span
                key={i}
                style={{ height: `${height}%` }}
                className="w-6 rounded-t-md bg-gradient-to-t from-sky-500/10 to-sky-300/70"
              />
            ))}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />

        {metricValue && (
          <div className="glass absolute bottom-4 right-4 rounded-xl px-3 py-2">
            <p className="font-display text-lg font-bold text-white">{metricValue}</p>
            {metricLabel && <p className="text-[10px] text-slate-400">{metricLabel}</p>}
          </div>
        )}
      </div>

      {/* Text area */}
      <div className="flex flex-1 flex-col p-6">
        {category && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-300">
            {category}
          </p>
        )}
        <h3 className="mt-2 font-display text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{description}</p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:border-transparent hover:bg-sky-400 hover:text-slate-900"
            >
              ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;