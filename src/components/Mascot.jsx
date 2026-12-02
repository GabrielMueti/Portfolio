import { useState, useEffect, useRef } from "react";

function Mascot() {
  const [open, setOpen] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [anim, setAnim] = useState("");
  const [glow, setGlow] = useState(false);
  const [message, setMessage] = useState("");
  const timers = useRef([]);

  // Clear any running timers when the component disappears
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function later(fn, ms) {
    timers.current.push(setTimeout(fn, ms));
  }

  function handlePet() {
    const trick = petCount % 3;
    setPetCount(petCount + 1);

    if (trick === 0) {
      // 1st pet: eyes glow
      setMessage("Purr... ✨");
      setGlow(true);
      later(() => setGlow(false), 3000);
      later(() => setMessage(""), 3000);
    } else if (trick === 1) {
      // 2nd pet: backflip
      setMessage("Wheee! 🌀");
      setAnim("animate-backflip");
      later(() => setAnim(""), 1000);
      later(() => setMessage(""), 2000);
    } else {
      // 3rd pet: shake, then roll over
      setMessage("Shake it off! 🐾");
      setAnim("animate-shake");
      later(() => setAnim("animate-roll"), 800);
      later(() => setAnim(""), 2000);
      later(() => setMessage(""), 2600);
    }
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Speech bubble after a pet */}
      {message && (
        <p className="glass mb-2 rounded-xl px-3 py-2 text-[11px] font-medium text-slate-300">
          {message}
        </p>
      )}

      {/* Menu: it sits inside the same box as the cat, so moving the mouse
          from the cat to the menu doesn't close it */}
      {open && (
        <div className="glass mb-2 flex w-44 flex-col gap-1 rounded-xl p-2">
          <button
            onClick={handlePet}
            className="rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-sky-300"
          >
            🐾 Pet me
          </button>
          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-sky-300"
          >
            ↗ Jump to projects
          </a>
        </div>
      )}

      {/* The cat. Clicking toggles the menu, which is how it works on touch screens */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open the cat menu"
        aria-expanded={open}
        className="glass flex h-16 w-16 items-center justify-center rounded-full transition hover:scale-105"
      >
        <span className={`block ${anim}`}>
          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <path d="M14 28 L17 8 L30 19 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <path d="M50 28 L47 8 L34 19 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="32" cy="38" rx="20" ry="17" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <ellipse
              cx="24"
              cy="36"
              rx={glow ? 4.8 : 4}
              ry={glow ? 3.8 : 3}
              fill={glow ? "#a5f3fc" : "#22d3ee"}
              style={{
                filter: glow ? "drop-shadow(0 0 5px #22d3ee) drop-shadow(0 0 10px #22d3ee)" : "none",
                transition: "all 0.3s",
              }}
            />
            <ellipse
              cx="40"
              cy="36"
              rx={glow ? 4.8 : 4}
              ry={glow ? 3.8 : 3}
              fill={glow ? "#a5f3fc" : "#22d3ee"}
              style={{
                filter: glow ? "drop-shadow(0 0 5px #22d3ee) drop-shadow(0 0 10px #22d3ee)" : "none",
                transition: "all 0.3s",
              }}
            />
            <path d="M30 42 h4 l-2 2.5 z" fill="#f472b6" />
            <path d="M14 42 L22 43 M14 47 L22 45 M50 42 L42 43 M50 47 L42 45" stroke="#64748b" strokeWidth="1" />
          </svg>
        </span>
      </button>
    </div>
  );
}

export default Mascot;