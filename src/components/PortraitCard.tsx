import { PORTRAIT } from "../data/site";

/**
 * The about-page identity block.
 *
 * Drop a real photograph into PORTRAIT (in src/data/site.ts) and this renders it
 * exactly as designed. While PORTRAIT is empty it falls back to the typographic
 * monogram card — no stock faces, no stand-in stranger.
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
  const hasPhoto = Boolean(PORTRAIT);

  return (
    <div
      data-reveal
      className="img-frame group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-line bg-paper-2"
    >
      {hasPhoto ? (
        /* a logo lockup, not a photograph — show all of it, on the brand's
           own black field, with room to breathe */
        <div className="absolute inset-0 bg-[#08080a]">
          <img
            src={PORTRAIT}
            alt={`${name} — logo`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block h-full w-full object-contain p-[8%]"
            style={{ filter: "none", transform: "none", scale: "1" }}
          />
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
