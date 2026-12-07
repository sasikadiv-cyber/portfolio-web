import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ABOUT_BIO, PORTRAIT, PROFILE, STATS } from "../data/site";
import { useReveal } from "../lib/hooks";
import BuildingSection from "./BuildingSection";
import PageBanner from "./PageBanner";
import ProcessSection from "./ProcessSection";

/** Counts up to a number when scrolled into view — years are shown as-is. */
function StatValue({ value }: { value: number }) {
  const target = value;
  const animate = target < 1000;
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting || done.current) return;
          done.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / 1400);
            setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.disconnect();
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, animate]);

  if (!animate) return <span>{value}</span>;
  return <span ref={ref}>{n}</span>;
}

export default function AboutPage({ onContact }: { onContact: () => void }) {
  useReveal(true);

  return (
    <main className="pb-20 md:pb-28">
      {/* ---------------- cinematic header ---------------- */}
      <PageBanner
        page="about"
        label="About"
        title="Still learning. Still building."
        note="Six years of teaching myself the web — and the work that came out of it."
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">

      {/* ---------------- portrait + story ---------------- */}
      <section className="mt-14 grid gap-y-12 border-b border-line pb-16 md:mt-20 md:grid-cols-12 md:gap-x-12 md:pb-24">
        <div className="md:col-span-4">
          <div
            data-reveal
            className="img-frame rv-media group rounded-[18px] overflow-hidden border border-line"
          >
            <img
              src={PORTRAIT}
              alt={`Portrait of ${PROFILE.name}`}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="img-portrait aspect-[4/5] w-full object-cover"
            />
          </div>
          <p data-reveal className="mt-5 text-[13px] text-mute">
            {PROFILE.name}, {PROFILE.location}
          </p>

          {/* availability chip */}
          <div
            data-reveal
            style={{ ["--rv-delay" as string]: "120ms" }}
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(212,175,55,0.15)]" />
            <span className="text-[13px] text-ink-2">
              Open to work &amp; learning
            </span>
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="max-w-2xl space-y-6">
            <p data-reveal className="text-[16px] leading-[1.85] text-ink-2 md:text-[17px]">
              {ABOUT_BIO.lead}
            </p>
            {ABOUT_BIO.body.map((para, i) => (
              <p
                key={i}
                data-reveal
                style={{ ["--rv-delay" as string]: `${110 + i * 80}ms` }}
                className="text-[16px] leading-[1.85] text-ink-2 md:text-[17px]"
              >
                {para}
              </p>
            ))}
            <p
              data-reveal
              style={{ ["--rv-delay" as string]: "290ms" }}
              className="text-[15px] leading-[1.8] text-mute"
            >
              {ABOUT_BIO.closing}
            </p>
          </div>

          {/* stats */}
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                data-reveal
                style={{ ["--rv-delay" as string]: `${i * 80}ms` }}
              >
                <dt className="text-[26px] leading-none font-medium text-ink md:text-[30px]">
                  <StatValue value={s.count} />
                </dt>
                <dd className="mt-2 text-[13px] leading-[1.5] text-mute">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- how I work ---------------- */}
      <ProcessSection />

      {/* ---------------- what I'm building ---------------- */}
      <BuildingSection />

      {/* ---------------- cta ---------------- */}
      <div
        data-reveal
        className="mt-4 flex flex-col gap-6 rounded-[20px] border border-line bg-paper-2 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10"
      >
        <div>
          <p className="label mb-3">Work together</p>
          <p className="max-w-md text-[clamp(1.2rem,2.6vw,1.7rem)] leading-[1.3] font-medium text-ink">
            Tell me what you're building — I'll show you how it could look.
          </p>
        </div>
        <button
          onClick={onContact}
          className="group btn-lift inline-flex w-fit shrink-0 cursor-pointer items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[14px] text-paper transition-opacity duration-200 hover:opacity-85"
        >
          Start a conversation
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        </div>
      </div>
    </main>
  );
}
