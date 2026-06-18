import { learningOutcomes } from '../data/workshop';

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-volt-dark">
            <span className="h-px w-8 bg-volt-dark/60" />
            The Learning Path
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            What your child will build up to
          </h2>
          <p className="mt-4 font-body text-ink-soft">
            Each week wires into the next — concepts connect like a circuit, building toward one
            final, working project.
          </p>
        </div>

        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learningOutcomes.map((outcome, index) => (
            <li
              key={outcome.title}
              className="group relative rounded-2xl border border-line bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="hex-node mb-4 flex h-10 w-10 items-center justify-center bg-ink font-mono text-sm font-semibold text-volt">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-lg font-semibold text-ink">{outcome.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
                {outcome.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
