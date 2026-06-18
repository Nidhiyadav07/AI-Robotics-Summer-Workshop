import { useEnquiryForm } from '../hooks/useEnquiryForm';
import type { EnquiryFormData } from '../types';

const FIELDS: Array<{
  name: keyof EnquiryFormData;
  label: string;
  type: string;
  placeholder: string;
  autoComplete: string;
}> = [
  { name: 'name', label: "Child's / Parent's Name", type: 'text', placeholder: 'e.g. Aarav Sharma', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' },
  { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', autoComplete: 'tel' },
];

export default function RegistrationForm() {
  const { formData, errors, status, serverMessage, handleChange, handleBlur, handleSubmit } =
    useEnquiryForm();

  const isSubmitting = status === 'submitting';

  return (
    <section id="enroll" className="relative overflow-hidden bg-ink text-paper">
      <div className="bg-circuit absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-volt">
            <span className="h-px w-8 bg-volt/60" />
            Reserve a Seat
            <span className="h-px w-8 bg-volt/60" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Enroll for the July batch
          </h2>
          <p className="mt-3 font-body text-paper/70">
            Tell us how to reach you — we'll confirm the seat and send joining details by email.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative rounded-3xl border border-paper/15 bg-ink/60 p-7 shadow-chip backdrop-blur sm:p-9"
        >
          {/* corner pins, echoing an IC chip */}
          <span className="absolute left-4 top-0 h-2 w-px -translate-y-2 bg-volt/60" aria-hidden="true" />
          <span className="absolute right-4 top-0 h-2 w-px -translate-y-2 bg-volt/60" aria-hidden="true" />
          <span className="absolute bottom-0 left-4 h-2 w-px translate-y-2 bg-volt/60" aria-hidden="true" />
          <span className="absolute bottom-0 right-4 h-2 w-px translate-y-2 bg-volt/60" aria-hidden="true" />

          <div className="grid gap-5">
            {FIELDS.map((field) => {
              const errorMessage = errors[field.name];
              const fieldId = `field-${field.name}`;
              const errorId = `${fieldId}-error`;

              return (
                <div key={field.name}>
                  <label htmlFor={fieldId} className="mb-1.5 block font-body text-sm font-medium text-paper/80">
                    {field.label}
                  </label>
                  <input
                    id={fieldId}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    onBlur={() => handleBlur(field.name)}
                    aria-invalid={Boolean(errorMessage)}
                    aria-describedby={errorMessage ? errorId : undefined}
                    disabled={isSubmitting}
                    className={`w-full rounded-xl border bg-paper/5 px-4 py-3 font-body text-sm text-paper placeholder:text-paper/35 outline-none transition-colors focus:bg-paper/10 disabled:opacity-60 ${
                      errorMessage ? 'border-coral' : 'border-paper/20 focus:border-volt'
                    }`}
                  />
                  {errorMessage && (
                    <p id={errorId} className="mt-1.5 font-body text-xs text-coral">
                      {errorMessage}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-volt px-6 py-3.5 font-display text-base font-semibold text-ink transition-transform hover:-translate-y-0.5 hover:bg-spark disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting && (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
                aria-hidden="true"
              />
            )}
            {isSubmitting ? 'Submitting…' : 'Enroll Now'}
          </button>

          <p className="mt-4 text-center font-mono text-[11px] text-paper/40">
            By submitting, you agree to be contacted about this workshop.
          </p>

          {status === 'success' && (
            <p
              role="status"
              className="mt-5 rounded-xl border border-volt/30 bg-volt/10 px-4 py-3 text-center font-body text-sm text-volt"
            >
              {serverMessage}
            </p>
          )}
          {status === 'error' && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-coral/30 bg-coral/10 px-4 py-3 text-center font-body text-sm text-coral"
            >
              {serverMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
