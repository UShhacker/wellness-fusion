import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function CinematicLoader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onDone();
      return;
    }

    const skipTimer = setTimeout(() => setShowSkip(true), 1000);
    const tl = gsap.timeline({ onComplete: onDone });

    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(pathRef.current, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" });
    }

    if (titleRef.current) {
      const chars = titleRef.current.querySelectorAll("span");
      tl.fromTo(
        chars,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.06, duration: 0.5, ease: "power2.out" },
        "-=0.4",
      );
    }

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: "power2.out", transformOrigin: "left" },
    );

    tl.to(leftRef.current, { xPercent: -100, duration: 0.9, ease: "expo.out" }, "+=0.2");
    tl.to(rightRef.current, { xPercent: 100, duration: 0.9, ease: "expo.out" }, "<");
    tl.to(rootRef.current, { autoAlpha: 0, duration: 0.2 }, "-=0.2");

    return () => {
      clearTimeout(skipTimer);
      tl.kill();
    };
  }, [onDone]);

  const text = "WELLNESS FUSION";

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] pointer-events-none">
      <div ref={leftRef} className="absolute inset-y-0 left-0 w-1/2 bg-[#0A0A0A] pointer-events-auto" />
      <div ref={rightRef} className="absolute inset-y-0 right-0 w-1/2 bg-[#0A0A0A] pointer-events-auto" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center px-6">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            ref={pathRef}
            d="M12 2c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z M12 6v14"
            stroke="var(--gold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <h1
          ref={titleRef}
          className="font-display text-cream text-3xl md:text-5xl tracking-[0.25em]"
        >
          {text.split("").map((c, i) => (
            <span key={i} className="inline-block">
              {c === " " ? "\u00A0" : c}
            </span>
          ))}
        </h1>

        <div ref={lineRef} className="h-px w-40 bg-[color:var(--gold)] origin-left" />
      </div>

      {showSkip && (
        <button
          onClick={onDone}
          className="absolute top-5 right-5 text-xs uppercase tracking-widest text-cream/70 hover:text-[color:var(--gold)] pointer-events-auto"
        >
          Skip intro →
        </button>
      )}
    </div>
  );
}
