import { PROCESS } from "../data/site";

const ICONS: Record<string, React.ReactNode> = {
  /* compass — understand */
  compass: (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.4 8.6-1.9 4.9-4.9 1.9 1.9-4.9 4.9-1.9Z" />
    </svg>
  ),
  /* layout — structure */
  layout: (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="2" />
      <path d="M3.4 9.2h17.2M9.6 9.2V20.6" />
    </svg>
  ),
  /* code — build */
  code: (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m8.6 8.4-4 3.6 4 3.6" />
      <path d="m15.4 8.4 4 3.6-4 3.6" />
      <path d="m13.4 5.4-2.8 13.2" />
    </svg>
  ),
  /* rocket — ship */
  rocket: (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13.6 4.2c3.1-.9 5.4-.6 6.2.2.8.8 1.1 3.1.2 6.2-.7 2.5-3.9 5.7-6.6 7.1l-2.1-2.1-2.1-2.1c1.4-2.7 4.6-5.9 7.1-6.6Z" />
      <path d="m9.4 14.6-2.1 2.1M7.2 9.8 5 9.2l-1.4 1.4 2.6 1.4M14.2 16.8l.6 2.2-1.4 1.4-1.4-2.6" />
      <circle cx="15.1" cy="8.9" r="1.5" />
    </svg>
  ),
};

export default function ProcessSection() {
  return (
    <section className="border-b border-line py-16 md:py-24">
      <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between md:gap-16">
        <div>
          <p data-reveal className="label mb-5">
            How I work
          </p>
          <h2
            data-reveal
            style={{ ["--rv-delay" as string]: "70ms" }}
            className="max-w-lg text-[clamp(1.35rem,2.8vw,1.9rem)] leading-[1.3] font-medium text-ink"
          >
            Four steps, no mystery.
          </h2>
        </div>
        <p
          data-reveal
          style={{ ["--rv-delay" as string]: "140ms" }}
          className="max-w-sm text-[14px] leading-[1.7] text-mute"
        >
          I've had no formal training — everything here came from building
          things. So the process is the part I take most seriously.
        </p>
      </div>

      <ol className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((step, i) => (
          <li
            key={step.n}
            data-reveal
            style={{ ["--rv-delay" as string]: `${i * 80}ms` }}
            className="group relative flex flex-col bg-paper p-7 transition-colors duration-300 hover:bg-paper-2 md:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-mute transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                {ICONS[step.icon]}
              </span>
              <span className="text-[12px] tracking-[0.18em] text-mute/70">
                {step.n}
              </span>
            </div>
            <h3 className="mt-7 text-[15.5px] leading-snug font-medium text-ink">
              {step.title}
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.7] text-mute">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
