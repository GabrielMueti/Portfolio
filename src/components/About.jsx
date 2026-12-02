import Rich from "../lib/Rich";

function About({ name, eyebrow, heading, text, image, skillsHeading, skills }) {
  if (!text && !image && skills.length === 0) return null;

  return (
    <section id="about" className="scroll-mt-24 px-4 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
          {eyebrow}
        </p>

        <div className="mt-6 grid gap-10 md:items-center">
          

          <div>
            {image && (
              <img
                src={image}
                alt={`Portrait of ${name}`}
                className="mb-6 h-24 w-24 rounded-2xl border border-white/10 object-cover"
              />
            )}

            {text && (
              <p className="whitespace-pre-line leading-relaxed text-slate-400">{text}</p>
            )}

            {skills.length > 0 && (
              <div className="mt-6">
                {skillsHeading && (
                  <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
                    {skillsHeading}
                  </h3>
                )}
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-sky-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;