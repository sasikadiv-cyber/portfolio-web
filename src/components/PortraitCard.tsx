/**
 * The about-page identity block.
 *
 * The avatar is the brand lockup (S mark + Gedbar wordmark) as supplied, in two
 * variants: white-on-transparent for the dark theme, black-on-transparent for
 * the light theme. No stock faces, no stand-in stranger.
 */
export default function PortraitCard({
  name,
  initials,
  role,
}: {
  name: string;
  initials: string;
  role: string;
}) {
  const hasPhoto = true;

  return (
    <div
      data-reveal
      className="img-frame group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-line bg-paper-2"
    >
      {/* the arrow badge slides in on hover — a quiet link to the contact page */}
      <a
        href="#/contact"
        aria-label="Start a conversation"
        className="portrait-badge absolute right-4 top-4 z-10 cursor-pointer grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </a>

      {hasPhoto ? (
        /* a logo lockup, not a photograph — the artwork carries its own
           transparent field, so it sits straight on the card surface.
           White S on dark, black S on light (see .portrait-art in index.css). */
        <div className="portrait-field absolute inset-0">
          <div
            className="portrait-art absolute inset-[8%]"
            role="img"
            aria-label={`${name} — logo`}
          />
          {/* halftone dot wash — fades in on hover, the card's one flourish */}
          <div aria-hidden className="portrait-halftone absolute inset-0" />
        </div>
      ) : (
        <>
          {/* soft radial wash + hairline grid — the whole "portrait" */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 0%, color-mix(in oklab, var(--color-accent) 16%, transparent) 0%, transparent 62%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              maskImage:
                "radial-gradient(80% 70% at 50% 45%, black 0%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(80% 70% at 50% 45%, black 0%, transparent 78%)",
            }}
          />

          {/* monogram */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
            <div className="flex items-start justify-between">
              <span className="text-[11px] tracking-[0.2em] text-mute/70 uppercase">
                Est. 2020
              </span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(212,175,55,0.16)]"
                aria-hidden
              />
            </div>

            <div className="flex flex-1 items-center justify-center">
              <span
                aria-hidden
                className="select-none text-[clamp(5rem,11vw,8.5rem)] leading-none font-medium tracking-[-0.04em] text-ink/90"
              >
                {initials}
              </span>
            </div>

            <div>
              <div className="mb-4 h-px w-12 bg-accent/70" aria-hidden />
              <p className="text-[15px] leading-tight font-medium text-ink">
                {name}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-mute">
                {role}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
