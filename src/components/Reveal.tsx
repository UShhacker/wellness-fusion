import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Reveal children on scroll (y rise + fade). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "article" | "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(el, { opacity: 0, y });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.8, delay, ease: "power2.out" });
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);

  // @ts-expect-error dynamic tag with ref
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
