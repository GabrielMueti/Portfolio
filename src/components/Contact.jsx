import { useState, useEffect, useRef } from "react";
import Rich from "../lib/Rich";
import SocialLinks from "./SocialLinks";

function Contact({ eyebrow, heading, subtitle, buttonText, email, phone, location, socials }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  // Close the menu when clicking anywhere else, or pressing Escape
  useEffect(() => {
    function handleClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const linkedin = socials.find((s) => s.label.toLowerCase().includes("linkedin"));

  const gmailUrl = email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent("Hi Fabianna, I came across your portfolio and would love to connect.")}`
    : null;

  // Build the list of ways to get in touch
  const options = [];
  if (gmailUrl) options.push({ label: "Email me (Gmail)", icon: "✉", href: gmailUrl });
  if (linkedin) options.push({ label: "Message on LinkedIn", icon: "in", href: linkedin.url });

  const buttonClass =
    "rounded-xl bg-gradient-to-r from-sky-300 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-sky-500/25 transition hover:brightness-110";

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-24">
      <div className="glass relative mx-auto w-full max-w-5xl rounded-3xl px-6 py-14 sm:px-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
              {eyebrow}
            </p>

            <h2 className="mt-6 whitespace-pre-line font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <Rich text={heading} />
            </h2>

            {subtitle && (
              <p className="mt-6 max-w-md whitespace-pre-line text-sm leading-relaxed text-slate-400">
                {subtitle}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {options.length === 1 && (
                <a
                  href={options[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass}
                >
                  {options[0].icon} {buttonText}
                </a>
              )}

              {options.length > 1 && (
                <div ref={boxRef} className="relative">
                  <button
                    onClick={() => setOpen(!open)}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    className={buttonClass}
                  >
                    ✉ {buttonText} ▾
                  </button>

                  {open && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full z-20 mt-2 w-56 rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl"
                    >
                      {options.map((option) => (
                        <a
                          key={option.label}
                          href={option.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-sky-300"
                        >
                          <span className="w-5 text-center text-xs font-bold text-sky-300">
                            {option.icon}
                          </span>
                          {option.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <SocialLinks socials={socials} />
            </div>

            {(phone || location || email) && (
              <ul className="mt-6 space-y-1 text-sm text-slate-400">
                {email && <li>{email}</li>}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white">
                      {phone}
                    </a>
                  </li>
                )}
                {location && <li>{location}</li>}
              </ul>
            )}
          </div>

          <div className="hidden h-28 w-28 items-center justify-center rounded-full border border-sky-400/20 text-2xl text-sky-300 md:flex">
            {"</>"}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;