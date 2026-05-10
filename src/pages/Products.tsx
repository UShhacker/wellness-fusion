import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { useSeo } from "../lib/seo";

type Cat = "all" | "detox" | "super" | "kits";

const productList: { name: string; desc: string; tags: string[]; cat: Exclude<Cat, "all">; image?: string }[] = [
  { name: "Biome Medic", desc: "Supports gut health by detoxifying glyphosate, rebuilding beneficial bacteria, and restoring the microbiome.", tags: ["Detox Glyphosate", "Digestion", "Immunity"], cat: "detox", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F941889d4aae242c8a065e7d8f89d1e31?format=webp&width=800&height=1200" },
  { name: "Purium Power Shake", desc: "12 powerhouse organic ingredients — spirulina, wheatgrass, oat, quinoa, chia and more. Fully USDA Organic, glyphosate tested.", tags: ["USDA Organic", "Real-food vitamins", "Daily nutrition"], cat: "super", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F8a1c2b74a1684a2bb39054289f351ab4?format=webp&width=800&height=1200" },
  { name: "Bio Fruit", desc: "Antioxidant-rich organic fruit superfood blend.", tags: ["Antioxidants", "Organic"], cat: "super", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2Fc50b0ae5a2844f29b3a65256e9ce9c0f?format=webp&width=800&height=1200" },
  { name: "Juice Bar Bag", desc: "Complete juice cleanse kit: Coco-Hydrate, Can't Beet This, Bio-Fruit, Carrot Juice, Green Spectrum, Aloe Digest. Each serving just over $1.", tags: ["Cleanse", "Hydration", "Detox"], cat: "kits", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F467778bc2bc64f4f922ad30fca8486bf?format=webp&width=800&height=1200" },
  { name: "Can't Beet This", desc: "Beet-based superfood for circulation and stamina.", tags: ["Energy", "Circulation"], cat: "super", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F3a0f4924d0464f2a922332903cdb0f1f?format=webp&width=800&height=1200" },
  { name: "Green Spectrum (Lemon)", desc: "Refreshing greens blend with bright lemon notes.", tags: ["Greens", "Daily"], cat: "super", image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F33a932ede41a49bfadd96b61a13ec180?format=webp&width=800&height=1200" },
];

const promise = [
  "Compostable Packaging", "USDA Certified Organic", "Regenerative Agriculture",
  "No additives, no fillers", "Cellular Regeneration", "60-Day Money-Back Guarantee",
  "Vegan & Gluten Free", "Raw & Kosher Disclosure", "NonGMO & Organic Disclosure",
  "Glyphosate (Roundup) Detox", "Superfoods for Families", "Changing Lives through Nutrition",
  "Integrity", "Nutrient Density with Enzymes",
];

const filters: { key: Cat; label: string }[] = [
  { key: "all", label: "All" },
  { key: "detox", label: "Detox & Gut Health" },
  { key: "super", label: "Superfoods" },
  { key: "kits", label: "Bundles & Kits" },
];

export default function Products() {
  useSeo({
    title: "Purium Products | Wellness Fusion Orlando",
    description: "USDA Organic, glyphosate-tested Purium superfoods — Power Shake, Biome Medic, Bio Fruit, and more.",
  });
  const [cat, setCat] = useState<Cat>("all");
  const visible = productList.filter((p) => cat === "all" || p.cat === cat);

  return (
    <>
      <section className="relative pt-32 pb-24 bg-[color:var(--charcoal)] text-cream overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => {
          const size = 4 + (i % 5) * 2;
          const left = (i * 37) % 100;
          const top = (i * 53) % 100;
          const delay = (i % 7) * 0.4;
          const dur = 5 + (i % 4);
          const gold = i % 2 === 0;
          return (
            <span
              key={i}
              className="absolute rounded-full opacity-50"
              style={{
                width: size, height: size, left: `${left}%`, top: `${top}%`,
                background: gold ? "var(--gold)" : "var(--sage)",
                animation: `float ${dur}s ease-in-out ${delay}s infinite alternate`,
              }}
            />
          );
        })}
        <style>{`@keyframes float { from { transform: translateY(0) } to { transform: translateY(-30px) } }`}</style>

        <div className="container-x relative z-10 text-center">
          <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-4">Shop</p>
          <h1 className="font-display text-5xl md:text-7xl text-balance">Pure. Organic. Transformative.</h1>
          <p className="mt-6 max-w-2xl mx-auto text-cream/75">
            A curated shelf of Purium superfoods — selected by Michael for real results.
          </p>
        </div>
      </section>

      <section className="py-20 container-x">
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setCat(f.key)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                cat === f.key
                  ? "bg-[color:var(--forest)] text-cream border-[color:var(--forest)]"
                  : "bg-card border-border hover:border-[color:var(--gold)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <article className="rounded-2xl border border-border bg-card overflow-hidden h-full flex flex-col transition hover:border-[color:var(--gold)] hover:-translate-y-1">
                <div className="aspect-[4/3] bg-gradient-to-br from-[color:var(--sage)]/30 to-[color:var(--forest)]/40 flex items-center justify-center overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.2">
                      <path d="M12 2c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z" />
                      <path d="M12 6v14" />
                    </svg>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[color:var(--gold)] uppercase tracking-widest">Purium</p>
                  <h3 className="font-display text-2xl mt-1">{p.name}</h3>
                  <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-[color:var(--forest)]/10 text-[color:var(--forest)]">{t}</span>
                    ))}
                  </div>
                  <Link to={`/products/${p.name.toLowerCase().replace(/\s+/g, "-")}`} className="btn-gold mt-6 text-center rounded-full px-5 py-2 text-sm font-medium">
                    View Details
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 container-x">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <Reveal>
            <img src="https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2Fe6d80840fce8480fa030a3ba00ca374a?format=webp&width=800&height=1200" alt="Purium wellness" className="rounded-2xl w-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Purium helps support a more proactive wellness lifestyle.</h2>
            <ul className="space-y-3 text-lg text-foreground/80">
              <li>✓ Daily superfood nutrition</li>
              <li>✓ Simple routines</li>
              <li>✓ Built-in consistency</li>
            </ul>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <Reveal delay={0.15}>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Less time planning. More consistency.</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Remove the guesswork from wellness. Our products are designed to fit seamlessly into your daily routine,
              supporting better nutrition and sustained health goals.
            </p>
          </Reveal>
          <Reveal>
            <img src="https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F8c665288c0df4638b94b3f1cb047d0e7?format=webp&width=800&height=1200" alt="Green juice" className="rounded-2xl w-full" />
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-20">
          <Reveal>
            <img src="https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F83d10fe8e558409c8d0d1354032236ee?format=webp&width=800&height=1200" alt="Community wellness" className="rounded-2xl w-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Most of us were taught to think about wellness reactively.</h2>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">
              Only after we feel tired, depleted, or off track do we take action. Purium shifts that paradigm —
              empowering you to be proactive about your health before problems arise.
            </p>
            <p className="font-medium text-[color:var(--forest)]">Choose prevention. Choose Purium.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x">
          <Reveal className="mb-10 text-center">
            <p className="uppercase tracking-widest text-xs text-[color:var(--forest)] mb-3">The Purium Promise</p>
            <h2 className="font-display text-4xl md:text-5xl">Why Purium?</h2>
          </Reveal>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
            {promise.map((item, i) => (
              <Reveal as="div" key={item} delay={i * 0.05} y={20}>
                <li className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="3" className="mt-0.5 shrink-0">
                    <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 container-x">
        <Reveal className="max-w-2xl mx-auto rounded-3xl bg-[color:var(--forest)] text-cream p-10 text-center">
          <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">Preferred Customer Value</p>
          <h2 className="font-display text-3xl mb-6">It's not the cost — it's the value.</h2>
          <div className="grid grid-cols-3 gap-4">
            <div><div className="font-display text-4xl text-[color:var(--gold)]">30</div><p className="text-xs text-cream/70 mt-1">Day Supply</p></div>
            <div><div className="font-display text-4xl text-[color:var(--gold)]">$12.83</div><p className="text-xs text-cream/70 mt-1">Per Day</p></div>
            <div><div className="font-display text-4xl text-[color:var(--gold)]">$4.28</div><p className="text-xs text-cream/70 mt-1">Per Meal</p></div>
          </div>
        </Reveal>
      </section>

      <section className="py-24 bg-[color:var(--charcoal)] text-cream">
        <div className="container-x grid md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">Education</p>
            <h2 className="font-display text-4xl mb-6">The hidden threat in your food.</h2>
            <div className="space-y-4 text-cream/80 leading-relaxed">
              <p>
                Before glyphosate (the active ingredient in Roundup) was patented in 1974,
                autoimmune and digestive disorders were rare. Today, glyphosate residues
                appear across the conventional food supply.
              </p>
              <p>
                Research links glyphosate exposure to disrupted gut bacteria, weakened
                immunity, and impaired metabolism — symptoms many people blame on gluten
                rather than the chemicals sprayed on their food.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <p className="text-xs uppercase tracking-widest text-[color:var(--gold)] mb-4">Cited Research</p>
              <h3 className="font-display text-2xl mb-4">A correlated rise.</h3>
              <p className="text-cream/80 text-sm leading-relaxed">
                Age-adjusted Parkinson's mortality rose during the same period that
                glyphosate use expanded across U.S. agriculture (Swanson et al.,
                <em> Interdisciplinary Toxicology</em>, 2014).
              </p>
              <p className="mt-6 text-xs text-cream/50">
                For educational purposes only. Consult your healthcare provider.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-[color:var(--gold)] text-center text-[color:var(--charcoal)]">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl">Ready to transform your health?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:3212178228" className="rounded-full bg-[color:var(--charcoal)] text-cream px-8 py-3 font-medium hover:scale-105 transition-transform">
              Contact Michael
            </a>
            <Link to="/services" className="rounded-full border border-[color:var(--charcoal)] px-8 py-3 font-medium hover:bg-[color:var(--charcoal)] hover:text-cream transition">
              Learn About Services
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
