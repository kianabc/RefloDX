// Illustrative graphics. None of these render real patient or device data.

export function Sonar({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className} fill="none">
      {[18, 32, 46].map((r, i) => (
        <path
          key={r}
          d={`M ${60 - r} ${60 - r} A ${r * 1.4142} ${r * 1.4142} 0 0 0 ${60 - r} ${60 + r}`}
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          opacity={1 - i * 0.25}
        />
      ))}
    </svg>
  );
}

/** Animated 24-hour trace shown over the hero photo. */
export function SignalCard() {
  const events = [
    { x: 96, h: 30 },
    { x: 182, h: 46 },
    { x: 268, h: 22 },
  ];
  const path =
    "M0 60 H70 C 82 60 86 58 90 44 S 100 30 104 44 S 112 60 124 60 H156 C 168 60 172 56 176 32 S 186 14 190 32 S 198 60 210 60 H244 C 254 60 258 58 262 48 S 270 38 274 48 S 282 60 292 60 H340";
  return (
    <figure className="w-full rounded-2xl border border-white/60 bg-white/92 p-5 shadow-[0_24px_60px_-20px_rgb(20_16_43/0.45)] backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative grid h-2.5 w-2.5 place-items-center">
            <span className="pulse-ring absolute h-2.5 w-2.5 rounded-full bg-signal" />
            <span className="h-2 w-2 rounded-full bg-signal" />
          </span>
          <span className="text-xs font-semibold text-ink">Continuous acoustic monitoring</span>
        </div>
        <span className="rounded-full bg-lilac px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-brand">
          Illustrative
        </span>
      </div>

      <svg viewBox="0 0 340 92" className="mt-4 w-full" role="img" aria-label="Illustrative signal trace with three detected events">
        <defs>
          <linearGradient id="trace-g" x1="0" x2="1">
            <stop offset="0" stopColor="#5d2685" />
            <stop offset="1" stopColor="#f04e23" />
          </linearGradient>
        </defs>
        {[20, 40, 60].map((y) => (
          <line key={y} x1="0" x2="340" y1={y} y2={y} stroke="#e7e2f0" strokeWidth="1" strokeDasharray="2 4" />
        ))}
        {events.map((e) => (
          <rect key={e.x} x={e.x - 22} y={60 - e.h - 8} width="44" height={e.h + 16} rx="6" fill="#f04e23" opacity="0.08" />
        ))}
        <path d={path} pathLength={1} className="trace" stroke="url(#trace-g)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t, i) => (
          <text key={t} x={i * 80 + (i === 0 ? 0 : i === 4 ? -24 : -12)} y="88" fontSize="8.5" fill="#736e8a" fontFamily="var(--font-inter)">
            {t}
          </text>
        ))}
      </svg>

      <figcaption className="mt-3 grid grid-cols-4 gap-2 border-t border-line pt-3">
        {["Direction", "Duration", "Frequency", "Magnitude"].map((m) => (
          <span key={m} className="text-[0.68rem] font-medium text-ink-soft">
            {m}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

/** Conceptual schematic of the sensing principle. Not a rendering of the device. */
export function SensingDiagram() {
  const planes = [110, 210, 310];
  return (
    <figure className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <svg viewBox="0 0 520 420" className="w-full" role="img" aria-labelledby="sd-title sd-desc">
        <title id="sd-title">Conceptual diagram of the SondeFlux sensing principle</title>
        <desc id="sd-desc">
          Three external transducers placed at different levels send low-pressure sound waves toward the esophagus. A bolus moving upward distends the esophagus and changes the reflected signal at each level in sequence.
        </desc>
        <defs>
          <linearGradient id="tissue" x1="0" x2="1">
            <stop offset="0" stopColor="#f7f5fb" />
            <stop offset="1" stopColor="#efe9f8" />
          </linearGradient>
          <linearGradient id="bolus" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f57c20" />
            <stop offset="1" stopColor="#f04e23" />
          </linearGradient>
        </defs>

        {/* tissue block */}
        <rect x="150" y="30" width="250" height="360" rx="28" fill="url(#tissue)" stroke="#e7e2f0" />
        <text x="388" y="52" textAnchor="end" fontSize="10" fill="#736e8a" fontFamily="var(--font-inter)">
          Soft tissue
        </text>

        {/* esophagus: collapsed lumen */}
        <rect x="282" y="40" width="16" height="340" rx="8" fill="#fff" stroke="#8a56b3" strokeWidth="1.5" />
        <text x="312" y="372" fontSize="10" fill="#5d2685" fontFamily="var(--font-inter)" fontWeight="600">
          Esophagus
        </text>

        {/* bolus travelling upward */}
        <g className="bolus-rise">
          <ellipse cx="290" cy="345" rx="19" ry="30" fill="url(#bolus)" opacity="0.92" />
        </g>

        {/* skin line */}
        <line x1="150" y1="58" x2="150" y2="362" stroke="#14102b" strokeWidth="2" strokeLinecap="round" />
        <text x="142" y="52" textAnchor="end" fontSize="10" fill="#736e8a" fontFamily="var(--font-inter)">
          Skin
        </text>

        {planes.map((y, i) => (
          <g key={y}>
            {/* transducer */}
            <rect x="116" y={y - 18} width="30" height="36" rx="8" fill="#5d2685" />
            <rect x="124" y={y - 10} width="5" height="20" rx="2.5" fill="#fff" opacity="0.5" />
            <line x1="40" y1={y} x2="116" y2={y} stroke="#e7e2f0" strokeWidth="1.5" strokeDasharray="3 4" />
            <text x="40" y={y - 8} fontSize="10" fill="#14102b" fontFamily="var(--font-inter)" fontWeight="600">
              Plane {3 - i}
            </text>
            {/* waves */}
            {[0, 1, 2].map((w) => (
              <path
                key={w}
                d={`M ${172 + w * 22} ${y - 14 - w * 4} Q ${182 + w * 22} ${y} ${172 + w * 22} ${y + 14 + w * 4}`}
                stroke="#8a56b3"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                className="wave-out"
                style={{ animationDelay: `${w * 0.35 + i * 0.2}s` }}
              />
            ))}
            {/* plane guide */}
            <line x1="150" y1={y} x2="400" y2={y} stroke="#5d2685" strokeWidth="1" strokeDasharray="2 5" opacity="0.35" />
          </g>
        ))}

        {/* direction arrow */}
        <g transform="translate(440 120)">
          <path d="M0 180 V10 m0 0 -8 12 m8 -12 8 12" stroke="#f04e23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="14" y="100" fontSize="10" fill="#f04e23" fontFamily="var(--font-inter)" fontWeight="600" transform="rotate(90 14 100)" textAnchor="middle">
            Retrograde flow
          </text>
        </g>
      </svg>
      <figcaption className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-ink-mute">
        Conceptual illustration of the sensing principle. Not a depiction of
        the device, its placement, or actual data.
      </figcaption>
    </figure>
  );
}
