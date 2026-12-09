// Illustrative graphics. None of these render real patient or device data.

const mono = "var(--font-plex-mono)";

/** Illustrative 24-hour trace, drawn as a plain chart. */
export function SignalFigure({ label = "Fig. 2" }: { label?: string }) {
  const events = [96, 182, 268];
  const path =
    "M0 60 H70 C 82 60 86 58 90 44 S 100 30 104 44 S 112 60 124 60 H156 C 168 60 172 56 176 32 S 186 14 190 32 S 198 60 210 60 H244 C 254 60 258 58 262 48 S 270 38 274 48 S 282 60 292 60 H340";
  return (
    <figure>
      <svg viewBox="0 0 340 96" className="w-full" role="img" aria-label="Illustrative signal trace over 24 hours with three marked events">
        {[20, 40, 60].map((y) => (
          <line key={y} x1="0" x2="340" y1={y} y2={y} stroke="#d8d1c4" strokeWidth="0.6" />
        ))}
        <line x1="0" x2="340" y1="72" y2="72" stroke="#1b1815" strokeWidth="0.8" />
        {events.map((x, i) => (
          <g key={x}>
            <line x1={x + 2} x2={x + 2} y1="8" y2="72" stroke="#d2401c" strokeWidth="0.6" strokeDasharray="2 2" />
            <text x={x + 5} y="13" fontSize="6.5" fill="#d2401c" fontFamily={mono}>
              E{i + 1}
            </text>
          </g>
        ))}
        <path d={path} pathLength={1} className="trace" stroke="#1b1815" strokeWidth="1.3" fill="none" />
        {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t, i) => (
          <text key={t} x={i * 85} y="84" textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} fontSize="6.5" fill="#7a7268" fontFamily={mono}>
            {t}
          </text>
        ))}
      </svg>
      <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[0.68rem] leading-relaxed text-ink-mute">
        <span className="text-ink">{label}.</span> Illustrative trace with three marked events. Not actual device data.
      </figcaption>
    </figure>
  );
}

/** Conceptual schematic of the sensing principle. Not a rendering of the device. */
export function SensingDiagram({ label = "Fig. 1" }: { label?: string }) {
  const planes = [110, 210, 310];
  return (
    <figure>
      <svg viewBox="0 0 520 420" className="w-full" role="img" aria-labelledby="sd-title sd-desc">
        <title id="sd-title">Conceptual diagram of the SondeFlux sensing principle</title>
        <desc id="sd-desc">
          Three external transducers placed at different levels send low-pressure sound waves toward the esophagus. A bolus moving upward distends the esophagus and changes the reflected signal at each level in sequence.
        </desc>
        <defs>
          <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#1b1815" strokeWidth="0.5" opacity="0.18" />
          </pattern>
        </defs>

        {/* tissue */}
        <rect x="150" y="30" width="250" height="360" fill="url(#hatch)" />
        <rect x="150" y="30" width="250" height="360" fill="none" stroke="#1b1815" strokeWidth="0.8" />

        {/* esophagus */}
        <rect x="281" y="30" width="18" height="360" fill="#f6f3ec" stroke="#1b1815" strokeWidth="1" />

        {/* bolus */}
        <g className="bolus-rise">
          <ellipse cx="290" cy="345" rx="17" ry="28" fill="#d2401c" />
        </g>

        {/* skin */}
        <line x1="150" y1="30" x2="150" y2="390" stroke="#1b1815" strokeWidth="2.2" />

        {planes.map((y, i) => (
          <g key={y}>
            <rect x="128" y={y - 16} width="20" height="32" fill="#1b1815" />
            <line x1="150" y1={y} x2="281" y2={y} stroke="#1b1815" strokeWidth="0.7" strokeDasharray="3 3" />
            {[0, 1, 2].map((w) => (
              <path
                key={w}
                d={`M ${168 + w * 18} ${y - 10 - w * 4} Q ${176 + w * 18} ${y} ${168 + w * 18} ${y + 10 + w * 4}`}
                stroke="#1b1815"
                strokeWidth="0.9"
                fill="none"
              />
            ))}
            <line x1="60" y1={y} x2="128" y2={y} stroke="#1b1815" strokeWidth="0.5" />
            <text x="60" y={y - 7} fontSize="10" fill="#1b1815" fontFamily={mono}>
              T{3 - i}
            </text>
          </g>
        ))}

        {/* labels with leader lines */}
        <line x1="299" y1="60" x2="430" y2="60" stroke="#1b1815" strokeWidth="0.5" />
        <text x="434" y="63" fontSize="10" fill="#1b1815" fontFamily={mono}>
          Esophagus
        </text>
        <line x1="360" y1="150" x2="430" y2="150" stroke="#1b1815" strokeWidth="0.5" />
        <text x="434" y="153" fontSize="10" fill="#1b1815" fontFamily={mono}>
          Soft tissue
        </text>
        <line x1="150" y1="405" x2="150" y2="392" stroke="#1b1815" strokeWidth="0.5" />
        <text x="150" y="416" textAnchor="middle" fontSize="10" fill="#1b1815" fontFamily={mono}>
          Skin
        </text>

        {/* direction */}
        <path d="M455 330 V210 m0 0 -5 9 m5 -9 5 9" stroke="#d2401c" strokeWidth="1.2" fill="none" />
        <text x="434" y="345" fontSize="10" fill="#d2401c" fontFamily={mono}>
          Retrograde
        </text>
        <text x="434" y="358" fontSize="10" fill="#d2401c" fontFamily={mono}>
          flow
        </text>
      </svg>
      <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[0.68rem] leading-relaxed text-ink-mute">
        <span className="text-ink">{label}.</span> Sensing principle. External transducers (T1 to T3) at
        separate planes register a bolus as it passes. Conceptual; not a
        depiction of the device or actual data.
      </figcaption>
    </figure>
  );
}
