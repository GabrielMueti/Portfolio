import { useState, useEffect } from "react";

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function Logo({ name, logoUrl, studioUrl, editMode, onExitEditMode }) {
  const [open, setOpen] = useState(false);

  const badge = logoUrl ? (
    <img
      src={logoUrl}
      alt={`${name} logo`}
      className="h-9 w-9 rounded-lg object-cover"
    />
  ) : (
    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-xs font-bold text-sky-300">
      {getInitials(name)}
    </span>
  );

  const settingsUrl = studioUrl
    ? `${studioUrl.replace(/\/$/, "")}/structure/siteSettings`
    : null;

  return (
    <div className="relative flex items-center gap-3">
      {editMode ? (
        <button
          onClick={() => setOpen(!open)}
          aria-label="Edit logo picture"
          aria-expanded={open}
          className="relative"
        >
          {badge}
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-sky-400 text-[9px] text-slate-900">
            ✎
          </span>
        </button>
      ) : (
        <a href="#home">{badge}</a>
      )}

      <a href="#home" className="font-display text-sm font-bold text-white">
        {name}
      </a>

      {editMode && open && (
        <div className="absolute left-0 top-full z-50 mt-4 w-72 rounded-xl border border-white/10 bg-slate-900 p-4 shadow-2xl">
          <p className="text-sm font-semibold text-white">
            {logoUrl ? "Change your logo picture" : "Add a logo picture"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            {logoUrl
              ? "Your picture is showing here. You can replace or remove it in Site Settings."
              : "No picture yet, so your initials are showing. Add a square picture to show here instead."}
          </p>

          {settingsUrl && (
            <a
              href={settingsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-lg bg-gradient-to-r from-sky-300 to-sky-500 px-4 py-2 text-center text-xs font-semibold text-slate-900"
            >
              {logoUrl ? "Change picture" : "Add picture"} →
            </a>
          )}

          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            Log in, open the <b>Main</b> tab, upload under "Logo picture", then
            click <b>Publish</b> and refresh this page.
          </p>

          <div className="mt-3 flex justify-between text-[11px]">
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
              Close
            </button>
            <button onClick={onExitEditMode} className="text-slate-400 hover:text-white">
              Exit edit mode
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Navbar({ name, hasAbout, availabilityText, logoUrl, studioUrl, editMode, onExitEditMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { label: "Home", href: "#home" },
    ...(hasAbout ? [{ label: "About", href: "#about" }] : []),
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const ids = ["home", "about", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [hasAbout]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="glass mx-auto max-w-5xl rounded-2xl">
        <nav className="flex items-center justify-between px-4 py-3">
          <Logo
            name={name}
            logoUrl={logoUrl}
            studioUrl={studioUrl}
            editMode={editMode}
            onExitEditMode={onExitEditMode}
          />

          <ul className="hidden gap-8 md:flex">
            {links.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`border-b pb-1 text-xs font-medium transition ${
                      isActive
                        ? "border-sky-400 text-white"
                        : "border-transparent text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            {availabilityText && (
              <span className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-200 lg:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {availabilityText}
              </span>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-2 text-slate-300 hover:bg-white/5 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        {isOpen && (
          <ul className="border-t border-white/10 px-4 py-3 md:hidden">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-sm text-slate-300 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

export default Navbar;