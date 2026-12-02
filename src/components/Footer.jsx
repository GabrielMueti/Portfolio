function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

function Footer({ name, text, studioUrl, logoUrl, onAdminClick }) {
  return (
    <footer className="px-4 pb-28 pt-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="" className="h-8 w-8 rounded-lg object-cover" />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-[10px] font-bold text-sky-300">
                {getInitials(name)}
              </span>
            )}
            <span className="font-semibold text-slate-300">{name}</span>
          </div>

          <p className="text-center">{text}</p>

          <p>© {new Date().getFullYear()}</p>
        </div>

        {studioUrl && (
          <div className="mt-6 flex justify-center">
            <a
              href={studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onAdminClick}
              className="glass rounded-xl px-5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
            >
               Admin
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;