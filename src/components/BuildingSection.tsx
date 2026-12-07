import { ArrowRight } from "lucide-react";
import { BUILDING } from "../data/site";

const ICONS: Record<string, React.ReactNode> = {
  /* broadcast tower */
  broadcast: (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="1.7" />
      <path d="M8.6 15.4a4.8 4.8 0 0 1 0-6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8" />
      <path d="M5.7 18.3a9 9 0 0 1 0-12.6M18.3 5.7a9 9 0 0 1 0 12.6" />
    </svg>
  ),
  /* shopping bag */
  bag: (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5.4 8.2h13.2l1 11.4a1.6 1.6 0 0 1-1.6 1.7H6a1.6 1.6 0 0 1-1.6-1.7l1-11.4Z" />
      <path d="M9.1 10.4V7.6a2.9 2.9 0 0 1 5.8 0v2.8" />
    </svg>
  ),
  /* camera */
  camera: (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3.4 8.8a2 2 0 0 1 2-2h2.1l1.3-1.9h6.4l1.3 1.9h2.1a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2V8.8Z" />
      <circle cx="12" cy="13" r="3.4" />
    </svg>
  ),
};

export default function BuildingSection() {
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="mb-11 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-16">
        <div>
          <p data-reveal className="label mb-5">
            What I'm building
          </p>
          <h2
            data-reveal
            style={{ ["--rv-delay" as string]: "70ms" }}
            className="max-w-lg text-[clamp(1.35rem,2.8vw,1.9rem)] leading-[1.3] font-medium text-ink"
          >
            The projects that are actually out there.
          </h2>
        </div>
        <p
          data-reveal
          style={{ ["--rv-delay" as string]: "140ms" }}
          className="max-w-sm text-[14px] leading-[1.7] text-mute"
        >
          One paid build, two hobby builds. No client list — just things I
          made and can show you living on the internet.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3 md:gap-6">
        {BUILDING.map((b, i) => (
          <article
            key={b.title}
            data-reveal
            style={{ ["--rv-delay" as string]: `${i * 90}ms` }}
            className="card-lift group relative flex flex-col rounded-[18px] border border-line bg-paper-2 p-6 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-mute transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                {ICONS[b.icon]}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11.5px] text-mute">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    b.status === "live"
                      ? "bg-accent shadow-[0_0_0_3px_rgba(212,175,55,0.14)]"
                      : "bg-mute/50"
                  }`}
                />
                {b.meta}
              </span>
            </div>

            <h3 className="mt-6 text-[17px] font-medium text-ink">{b.title}</h3>
            <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.7] text-mute">
              {b.text}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
              <a
                href={b.href}
                className="u-link text-[13.5px] text-ink transition-colors hover:text-accent"
              >
                {b.hrefLabel}
              </a>
              {b.live && (
                <a
                  href={b.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] text-mute transition-colors hover:text-ink"
                >
                  Visit
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
