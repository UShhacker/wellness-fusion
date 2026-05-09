import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { CinematicLoader } from "../components/CinematicLoader";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wellness Fusion | Massage Therapy & Nutritional Coaching | Orlando, FL" },
      {
        name: "description",
        content:
          "Heal. Nourish. Transform. Licensed massage therapy, nutritional coaching, and health coaching with Michael Iadarola, LMT in Orlando, FL.",
      },
    ],
  }),
  component: Home,
});

const services = [
  {
    title: "Massage Therapy",
    desc: "Evidence-based hands-on therapy for pain relief, mobility, and recovery.",
    icon: (
      <path d="M6 13c0-3 2-5 6-5s6 2 6 5v3a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-3Z M9 8V4 M15 8V4" />
    ),
  },
  {
    title: "Nutritional Coaching",
    desc: "Whole-food nutrition with USDA Organic Purium superfoods.",
    icon: <path d="M12 21c-5-3-8-7-8-12a8 8 0 0 1 16 0c0 5-3 9-8 12Z M12 3v18" />,
  },
  {
    title: "Health Coaching",
    desc: "Mind-body coaching for sustainable, long-term vitality.",
    icon: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  },
];

const products = [
  { name: "Biome Medic", tag: "Gut Detox" },
  { name: "Power Shake", tag: "Daily Superfood" },
  { name: "Bio Fruit", tag: "Antioxidants" },
  { name: "Juice Bar Kit", tag: "Cleanse" },
];

const testimonials = [
  { name: "Sarah K.", text: "Michael's combination of massage and nutrition advice changed my life." },
  { name: "David R.", text: "I finally feel pain-free after years of trying everything else." },
  { name: "Linda M.", text: "The Power Shake routine he set me up with is a daily ritual now." },
];

function StatCounter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            gsap.to(obj, {
              v: to,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
            });
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <>
      {loading && <CinematicLoader onDone={() => setLoading(false)} />}

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center text-cream overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600)",
          }}
        />
        <div className="absolute inset-0 bg-[color:var(--charcoal)]/55" />
        <div className="relative z-10 container-x py-32">
          <p className="uppercase tracking-[0.4em] text-[color:var(--gold)] text-xs mb-6">
            Wellness Fusion · Orlando, FL
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-balance leading-[1.05]">
            Heal. Nourish. Transform.
          </h1>
          <p className="mt-6 text-base md:text-lg text-cream/85 max-w-2xl mx-auto">
            Licensed Massage Therapy · Nutritional Coaching · Health Coaching
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:3212178228" className="btn-gold rounded-full px-7 py-3 font-medium">
              Book a Session
            </a>
            <Link to="/products" className="btn-ghost-cream rounded-full px-7 py-3 font-medium">
              Explore Products
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* WHO IS MICHAEL */}
      <section className="py-24 container-x grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden ring-4 ring-[color:var(--gold)]/40 bg-gradient-to-br from-[color:var(--sage)]/40 to-[color:var(--forest)]/40 flex items-center justify-center">
            <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
            </svg>
          </div>
        </Reveal>
        <Reveal>
          <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">Who is Michael</p>
          <h2 className="font-display text-4xl md:text-5xl mb-6">A whole-body approach to wellness.</h2>
          <p className="text-foreground/80 leading-relaxed">
            Michael Iadarola, LMT specializes in Physical Medicine and Rehabilitation
            with advanced training in massage therapy, nutritional coaching, and
            integrative health. Based in Orlando, FL, Michael brings a whole-body
            approach to wellness — combining hands-on therapy, certified nutrition
            guidance, and personalized health coaching to help clients feel their best.
          </p>
        </Reveal>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x">
          <Reveal className="text-center mb-14">
            <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">Services</p>
            <h2 className="font-display text-4xl md:text-5xl">A practice built on three pillars.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <article className="group h-full rounded-2xl border border-border bg-card p-8 transition-all hover:border-[color:var(--gold)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(200,168,75,0.4)]">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.4" className="mb-5">
                    {s.icon}
                  </svg>
                  <h3 className="font-display text-2xl mb-2">{s.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{s.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY + STATS */}
      <section className="py-24 bg-[color:var(--forest)] text-cream">
        <div className="container-x grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">Why Wellness Fusion</p>
            <h2 className="font-display text-4xl md:text-5xl">Decades of practice. One client at a time.</h2>
            <p className="mt-6 text-cream/80 leading-relaxed max-w-md">
              Real results come from a relationship — not a one-size-fits-all program.
              Every session is tailored to your body, your story, and your goals.
            </p>
          </Reveal>
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { n: 15, s: "+", label: "Years Experience" },
              { n: 500, s: "+", label: "Clients Served" },
              { n: 3, s: "", label: "Certifications" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-5xl md:text-6xl text-[color:var(--gold)]">
                  <StatCounter to={stat.n} suffix={stat.s} />
                </div>
                <p className="mt-2 text-sm text-cream/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">Featured Products</p>
            <h2 className="font-display text-4xl md:text-5xl">Pure. Organic. Transformative.</h2>
          </div>
          <Link to="/products" className="text-[color:var(--forest)] hover:text-[color:var(--gold)] underline underline-offset-4">
            View all products →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="rounded-2xl bg-card border border-border overflow-hidden h-full">
                <div className="aspect-square bg-gradient-to-br from-[color:var(--sage)]/30 to-[color:var(--forest)]/30 flex items-center justify-center">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.2">
                    <path d="M12 2c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z" />
                  </svg>
                </div>
                <div className="p-5">
                  <p className="text-xs text-[color:var(--gold)] uppercase tracking-wider">Purium</p>
                  <h3 className="font-display text-lg mt-1">{p.name}</h3>
                  <p className="text-xs text-foreground/60 mt-1">{p.tag}</p>
                  <Link to="/products" className="mt-3 block text-sm text-[color:var(--forest)] hover:text-[color:var(--gold)]">
                    Shop now →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[color:var(--charcoal)] text-cream overflow-hidden">
        <div className="container-x mb-10">
          <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl">Words from clients.</h2>
        </div>
        <div className="flex gap-6 animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <article
              key={i}
              className="min-w-[320px] md:min-w-[420px] rounded-2xl border border-white/10 p-8 bg-white/5"
            >
              <div className="text-[color:var(--gold)] mb-3">★★★★★</div>
              <p className="text-cream/85 leading-relaxed">"{t.text}"</p>
              <p className="mt-4 text-sm text-cream/60">— {t.name}</p>
            </article>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </section>
    </>
  );
}
