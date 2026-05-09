import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Massage, Nutritional & Health Coaching | Wellness Fusion" },
      {
        name: "description",
        content:
          "Therapeutic massage, whole-food nutritional coaching with Purium, and integrative health coaching in Orlando, FL.",
      },
    ],
  }),
  component: Services,
});

const purium = [
  "Compostable Packaging",
  "USDA Certified Organic",
  "Regenerative Agriculture",
  "No additives or fillers",
  "Glyphosate (Roundup) Detox",
  "NonGMO & Organic Full Disclosure",
  "Superfoods for Kids and Families",
  "60-Day Money-Back Guarantee",
];

const faqs = [
  {
    q: "How long is a typical massage session?",
    a: "Sessions range from 60 to 90 minutes depending on your goals.",
  },
  {
    q: "Do I need to commit to a Purium plan to work with you?",
    a: "No. Nutritional coaching is built around your lifestyle — Purium is one tool, not a requirement.",
  },
  {
    q: "Do you accept insurance?",
    a: "Services are private-pay; receipts can be provided for HSA/FSA reimbursement where applicable.",
  },
];

function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`rounded-lg border bg-card transition-all ${
              isOpen ? "border-l-4 border-l-[color:var(--gold)]" : ""
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium">{f.q}</span>
              <span className={`transition-transform ${isOpen ? "rotate-45" : ""} text-[color:var(--gold)] text-xl`}>+</span>
            </button>
            {isOpen && <div className="px-5 pb-5 text-foreground/75 text-sm">{f.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

function Services() {
  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 text-center"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--sage) 30%, var(--cream)), var(--cream))",
        }}
      >
        <div className="container-x">
          <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-4">Our Services</p>
          <h1 className="font-display text-5xl md:text-7xl text-balance">Transformative Services</h1>
          <p className="mt-6 max-w-2xl mx-auto text-foreground/75">
            A complete practice for the body and the systems that fuel it.
          </p>
        </div>
      </section>

      {/* Service 1 */}
      <section className="py-24 container-x grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="text-[color:var(--gold)] text-sm uppercase tracking-widest mb-2">01 — Massage Therapy</p>
          <h2 className="font-display text-4xl mb-4">Hands-on relief, rooted in clinical training.</h2>
          <p className="text-foreground/80 leading-relaxed">
            Therapeutic massage designed to relieve pain, restore mobility, and reduce
            stress. Specializing in Physical Medicine and Rehabilitation, Michael uses
            evidence-based techniques tailored to your body's unique needs.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
            {["Deep Tissue", "Swedish", "Sports Massage", "Rehabilitation"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)]" /> {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[color:var(--sage)]/30 to-[color:var(--forest)]/40" />
        </Reveal>
      </section>

      {/* Service 2 */}
      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x grid md:grid-cols-2 gap-12 items-center">
          <Reveal delay={0.15} className="md:order-2">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[color:var(--gold)]/30 to-[color:var(--sage)]/30" />
          </Reveal>
          <Reveal>
            <p className="text-[color:var(--gold)] text-sm uppercase tracking-widest mb-2">02 — Nutritional Coaching</p>
            <h2 className="font-display text-4xl mb-4">Whole-food nutrition with Purium.</h2>
            <p className="text-foreground/80 leading-relaxed">
              Guided by the science of whole-food nutrition, Michael helps you understand
              what your body truly needs. As a distributor of Purium Health Products —
              including the Power Shake, Biome Medic, and Bio Fruit — he offers USDA
              Certified Organic, non-GMO, glyphosate-tested nutrition solutions.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-2 text-sm">
              {purium.map((p, i) => (
                <Reveal as="div" key={p} delay={i * 0.05} y={10}>
                  <li className="flex items-start gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="3" className="mt-1 shrink-0">
                      <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {p}
                  </li>
                </Reveal>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Service 3 */}
      <section className="py-24 container-x grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="text-[color:var(--gold)] text-sm uppercase tracking-widest mb-2">03 — Health Coaching</p>
          <h2 className="font-display text-4xl mb-4">Whole-person coaching for vibrant living.</h2>
          <p className="text-foreground/80 leading-relaxed">
            Whole-person coaching that bridges the gap between physical health, mindset,
            and lifestyle. Together, we create a sustainable plan for vibrant long-term
            wellbeing — including gut microbiome health and the role it plays in
            immunity, energy, and mood.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[color:var(--forest)]/40 to-[color:var(--charcoal)]/30" />
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x max-w-2xl">
          <Reveal className="mb-8">
            <h2 className="font-display text-4xl">Frequently Asked Questions</h2>
          </Reveal>
          <Accordion />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[color:var(--forest)] text-cream text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl">Contact for Personalized Pricing</h2>
          <p className="mt-4 text-cream/80">Every plan is built around you.</p>
          <a href="tel:3212178228" className="btn-gold mt-8 inline-block rounded-full px-8 py-3 font-medium">
            Call 321-217-8228
          </a>
        </Reveal>
      </section>
    </>
  );
}
