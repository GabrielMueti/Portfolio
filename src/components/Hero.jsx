import Rich from "../lib/Rich";
import SocialLinks from "./SocialLinks";

function splitName(name) {
  const words = name.trim().split(/\s+/);
  if (words.length < 2) return [name, ""];
  const last = words.pop();
  return [words.join(" "), last];
}

function Orbit({ text, stats }) {
  const label = text.toUpperCase();
  const loop = `${label} • `.repeat(Math.max(1, Math.ceil(60 / (label.length + 3))));

  return (
    <a
      href="#projects"
      aria-label="View my projects"
      className="group relative mx-auto block h-72 w-72 sm:h-80 sm:w-80"
    >
      {/* Rotating text */}
      <svg viewBox="0 0 200 200" className="animate-orbit absolute inset-0">
        <defs>
          <path
            id="orbit-path"
            d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
          />
        </defs>
        <text fill="#7dd3fc" fontSize="7" letterSpacing="3" fontWeight="600">
          <textPath href="#orbit-path">{loop}</textPath>
        </text>
      </svg>

      {/* Rings */}
      <div className="absolute inset-3 rounded-full border border-sky-400/20 transition group-hover:border-sky-400/50" />
      <div className="absolute inset-10 rounded-full border border-sky-400/10" />

      {/* Dots */}
      <span className="absolute left-6 top-1/2 h-2 w-2 rounded-full bg-indigo-400" />
      <span className="absolute bottom-10 right-16 h-2 w-2 rounded-full bg-sky-400" />

      {/* Centre */}
      <span className="glass absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-[10px] font-semibold uppercase tracking-widest text-slate-300 transition group-hover:scale-105 group-hover:border-sky-400/50 group-hover:text-sky-300">
        View
        <span className="mt-1 text-sm">↗</span>
      </span>

      {/* Floating stat cards */}
      {stats[0] && (
        <div className="glass animate-float absolute -right-2 top-4 rounded-xl px-4 py-2.5 sm:-right-6">
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
            {stats[0].label}
          </p>
          <p className="font-display text-base font-bold text-white">{stats[0].value}</p>
        </div>
      )}
      {stats[1] && (
        <div className="glass animate-float absolute -left-2 bottom-6 rounded-xl px-4 py-2.5 [animation-delay:2s] sm:-left-8">
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
            {stats[1].label}
          </p>
          <p className="font-display text-base font-bold text-white">{stats[1].value}</p>
        </div>
      )}
    </a>
  );
}

function Hero({
  name,
  tagline,
  socials,
  greeting,
  cvUrl,
  cvButtonText,
  roleLabel,
  roleTitle,
  stats,
  orbitText,
}) {
  const [first, last] = splitName(name);

  return (
    <section id="home" className="flex min-h-screen items-center px-4 pb-16 pt-28">
      <div className="glass mx-auto grid w-full max-w-5xl items-center gap-12 rounded-3xl px-6 py-14 sm:px-12 lg:grid-cols-2">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
            <span className="h-px w-8 bg-sky-400/50" />
            {greeting}
          </p>

          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {first} {last && <span className="text-gradient">{last}</span>}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
            <Rich text={tagline} />
          </p>

          {roleTitle && (
            <p className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              {roleLabel}
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-medium text-slate-200">
                {roleTitle}
              </span>
            </p>
          )}

          {(cvUrl || socials.length > 0) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-xl px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  {cvButtonText}
                </a>
              )}
              <SocialLinks socials={socials} />
            </div>
          )}
        </div>

        <Orbit text={orbitText} stats={stats} />
      </div>
    </section>
  );
}

export default Hero;