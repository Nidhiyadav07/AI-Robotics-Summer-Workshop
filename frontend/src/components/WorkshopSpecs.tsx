import { workshopSpecs } from '../data/workshop';
import type { WorkshopSpec } from '../types';

const icons: Record<WorkshopSpec['icon'], JSX.Element> = {
  age: (
    <path
      d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4 0-7 2-7 4.5V21h14v-2.5c0-2.5-3-4.5-7-4.5Z"
      strokeWidth="1.5"
    />
  ),
  duration: <path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" strokeWidth="1.5" />,
  mode: (
    <path
      d="M4 5h16v11H4V5Zm5 14h6M12 16v3"
      strokeWidth="1.5"
    />
  ),
  fee: (
    <path
      d="M12 3v18M7 7.5c0-1.5 2-2.5 5-2.5s5 1 5 2.5-2 2.5-5 2.5-5 1-5 2.5 2 2.5 5 2.5 5 1 5 2.5-2 2.5-5 2.5-5-1-5-2.5"
      strokeWidth="1.4"
    />
  ),
  date: (
    <path
      d="M4 8h16M7 4v4M17 4v4M5 8h14v12H5V8Zm3 4h2v2H8v-2Z"
      strokeWidth="1.5"
    />
  ),
};

export default function WorkshopSpecs() {
  return (
    <section id="details" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-volt">
          <span className="h-px w-8 bg-volt/60" />
          Workshop Spec Sheet
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-5">
          {workshopSpecs.map((spec) => (
            <div key={spec.label} className="bg-ink px-5 py-7">
              <span className="hex-node mb-4 flex h-10 w-10 items-center justify-center bg-paper/5">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-volt"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[spec.icon]}
                </svg>
              </span>
              <p className="font-mono text-[11px] uppercase tracking-wider text-paper/45">
                {spec.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-paper sm:text-xl">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
