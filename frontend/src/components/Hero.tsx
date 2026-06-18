import { workshopMeta } from '../data/workshop';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div className="bg-circuit absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-volt">
            {workshopMeta.eyebrow}
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {workshopMeta.title}
          </h1>

          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-paper/75 sm:text-lg">
            {workshopMeta.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#enroll"
              className="rounded-full bg-volt px-7 py-3.5 font-display text-base font-semibold text-ink shadow-chip transition-transform hover:-translate-y-0.5 hover:bg-spark"
            >
              Enroll Now
            </a>
            <a
              href="#details"
              className="font-body text-sm font-medium text-paper/70 underline-offset-4 transition-colors hover:text-paper hover:underline"
            >
              See workshop details ↓
            </a>
          </div>

          <p className="mt-8 font-mono text-xs uppercase tracking-wider text-paper/50">
            Seats limited per batch · Starts 15 July 2026
          </p>
        </div>

        <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden="true">
          <CircuitIllustration />
        </div>
      </div>
    </section>
  );
}

function CircuitIllustration() {
  return (
    <svg viewBox="0 0 360 360" className="w-full">
      <g stroke="#2FE6B8" strokeWidth="1.5" strokeOpacity="0.5" fill="none">
        <path d="M40 180 H140 M220 180 H320" />
        <path d="M180 40 V140 M180 220 V320" />
        <path d="M90 90 L140 140 M220 220 L270 270" />
        <path d="M270 90 L220 140 M140 220 L90 270" />
      </g>

      {/* outer corner nodes */}
      {[
        [40, 180],
        [320, 180],
        [180, 40],
        [180, 320],
        [90, 90],
        [270, 90],
        [90, 270],
        [270, 270],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="#FFC84B" fillOpacity="0.8" />
      ))}

      {/* central hexagonal "robot head" node */}
      <polygon
        points="180,110 230,140 230,200 180,230 130,200 130,140"
        fill="#1B1B3A"
        stroke="#2FE6B8"
        strokeWidth="2"
      />
      <circle cx="158" cy="170" r="8" fill="#2FE6B8" />
      <circle cx="202" cy="170" r="8" fill="#2FE6B8" />
      <rect x="155" y="190" width="50" height="6" rx="3" fill="#FFC84B" />
    </svg>
  );
}
