import { Reveal } from "../components/Reveal";
import { useSeo } from "../lib/seo";

const certs = [
  "Licensed Massage Therapist (LMT)",
  "Physical Medicine & Rehabilitation Training",
  "Certified Nutritional Coach",
  "Integrative Health Coaching",
];

const pillars = [
  { n: "01", title: "Listen First", text: "Every plan starts with your story, your body, your goals." },
  { n: "02", title: "Treat the Whole Person", text: "Movement, nutrition, mindset — addressed together, not in isolation." },
  { n: "03", title: "Build Sustainable Habits", text: "Real change comes from small, consistent steps you can keep." },
];

export default function About() {
  useSeo({
    title: "About Michael Iadarola, LMT | Wellness Fusion Orlando",
    description:
      "Meet Michael Iadarola, LMT — Physical Medicine & Rehabilitation specialist, nutritional and health coach in Orlando, FL. NPI 1003160268.",
  });
  return (
    <>
      <section className="grid md:grid-cols-2 min-h-[80vh] pt-20">
        <div className="bg-[color:var(--forest)] text-cream flex items-center px-8 md:px-16 py-20">
          <div>
            <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-6">About</p>
            <h1 className="font-display text-4xl md:text-6xl leading-tight text-balance">
              "Your health is your greatest investment."
            </h1>
          </div>
        </div>
        <div className="bg-[color:var(--cream)] flex items-center px-8 md:px-16 py-20">
          <div>
            <h2 className="font-display text-3xl mb-4">Michael Iadarola, LMT</h2>
            <p className="text-foreground/75 leading-relaxed">
              Physical Medicine & Rehabilitation specialist, certified nutritional coach,
              and integrative health coach serving the Orlando community.
            </p>
            <dl className="mt-8 space-y-2 text-sm">
              <div className="flex gap-3"><dt className="text-[color:var(--forest)] font-medium w-24">NPI</dt><dd>1003160268</dd></div>
              <div className="flex gap-3"><dt className="text-[color:var(--forest)] font-medium w-24">Location</dt><dd>Orlando, FL 32803-7086</dd></div>
              <div className="flex gap-3"><dt className="text-[color:var(--forest)] font-medium w-24">Phone</dt><dd><a href="tel:3212178228" className="hover:text-[color:var(--gold)]">321-217-8228</a></dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="py-24 container-x">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <Reveal>
            <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">Bio</p>
            <h2 className="font-display text-4xl mb-6">A practitioner shaped by experience.</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                Michael combines hands-on therapy with the science of whole-food nutrition
                and the art of behavior change. His background in Physical Medicine and
                Rehabilitation gives him a clinical lens on pain, movement, and recovery —
                while his work as a Purium distributor and nutritional coach grounds his
                advice in food that actually heals.
              </p>
              <p>
                The result is a single practice that treats the whole person, not a
                symptom. Whether you're recovering from injury, struggling with energy and
                digestion, or rebuilding habits after a hard season — Michael meets you
                where you are.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <img src="https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F9e953423d4624489b526dd6cb293ebfb?format=webp&width=800&height=1200" alt="Michael Iadarola" className="rounded-2xl w-full shadow-lg" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x">
          <Reveal className="mb-10">
            <h2 className="font-display text-4xl">Certifications & Training</h2>
          </Reveal>
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {certs.map((c, i) => (
              <Reveal key={c} delay={i * 0.08}>
                <li className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.4" className="mt-0.5 shrink-0">
                    <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{c}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 container-x">
        <Reveal className="mb-12">
          <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">My Approach</p>
          <h2 className="font-display text-4xl">Three pillars that guide every session.</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <article>
                <div className="font-display text-6xl text-[color:var(--gold)] mb-3">{p.n}</div>
                <h3 className="font-display text-2xl mb-2">{p.title}</h3>
                <p className="text-foreground/75 leading-relaxed">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x max-w-2xl">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card p-10">
              <h2 className="font-display text-3xl mb-6">Office Hours</h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-foreground/70">Monday – Friday</div><div>9:00 AM – 5:00 PM</div>
                <div className="text-foreground/70">Saturday</div><div>Closed</div>
                <div className="text-foreground/70">Sunday</div><div>Closed</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[color:var(--gold)] py-20 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl text-[color:var(--charcoal)]">
            Ready to start your wellness journey?
          </h2>
          <a href="tel:3212178228" className="mt-8 inline-block rounded-full bg-[color:var(--charcoal)] text-cream px-8 py-3 font-medium hover:scale-105 transition-transform">
            Book a Session
          </a>
        </Reveal>
      </section>
    </>
  );
}
