function SocialLinks({ socials = [], className = "" }) {
  if (socials.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex h-11 items-center rounded-xl px-4 text-xs font-semibold text-slate-300 transition hover:border-sky-400/50 hover:text-sky-300"
          >
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;