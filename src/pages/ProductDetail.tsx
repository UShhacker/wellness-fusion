import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { useSeo } from "../lib/seo";

const productList: { name: string; desc: string; tags: string[]; cat: string; image?: string; price: number; fullDesc: string; benefits: string[] }[] = [
  {
    name: "Biome Medic",
    desc: "Supports gut health by detoxifying glyphosate, rebuilding beneficial bacteria, and restoring the microbiome.",
    tags: ["Detox Glyphosate", "Digestion", "Immunity"],
    cat: "detox",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F941889d4aae242c8a065e7d8f89d1e31?format=webp&width=800&height=1200",
    price: 384.95,
    fullDesc: "Biome Medic is specially formulated to support your gut microbiome health. After years of exposure to glyphosate and other chemicals, your beneficial bacteria need support. This product combines powerful detoxifying ingredients with probiotic-supporting compounds.",
    benefits: ["Detoxifies glyphosate residues", "Rebuilds beneficial bacteria", "Restores microbiome balance", "Supports digestive health", "Enhances immune function"],
  },
  {
    name: "Purium Power Shake",
    desc: "12 powerhouse organic ingredients — spirulina, wheatgrass, oat, quinoa, chia and more. Fully USDA Organic, glyphosate tested.",
    tags: ["USDA Organic", "Real-food vitamins", "Daily nutrition"],
    cat: "super",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F8a1c2b74a1684a2bb39054289f351ab4?format=webp&width=800&height=1200",
    price: 69.99,
    fullDesc: "The Purium Power Shake is more than just a protein powder — it's a complete meal replacement packed with 12 superfoods. Each serving delivers real nutrition from whole-food sources, not synthetic vitamins.",
    benefits: ["12 organic superfoods", "Complete amino acid profile", "Real-food vitamins and minerals", "USDA Certified Organic", "Glyphosate tested"],
  },
  {
    name: "Bio Fruit",
    desc: "Antioxidant-rich organic fruit superfood blend.",
    tags: ["Antioxidants", "Organic"],
    cat: "super",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2Fc50b0ae5a2844f29b3a65256e9ce9c0f?format=webp&width=800&height=1200",
    price: 54.99,
    fullDesc: "Bio Fruit brings the antioxidant power of berries, pomegranate, and acai to your daily routine. Packed with natural compounds that support cardiovascular health and cellular protection.",
    benefits: ["Rich in antioxidants", "Supports cardiovascular health", "Natural energy", "USDA Organic certified", "Non-GMO and glyphosate tested"],
  },
  {
    name: "Juice Bar Bag",
    desc: "Complete juice cleanse kit: Coco-Hydrate, Can't Beet This, Bio-Fruit, Carrot Juice, Green Spectrum, Aloe Digest. Each serving just over $1.",
    tags: ["Cleanse", "Hydration", "Detox"],
    cat: "kits",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F467778bc2bc64f4f922ad30fca8486bf?format=webp&width=800&height=1200",
    price: 189.99,
    fullDesc: "The Juice Bar Bag is a complete cleanse and hydration system. Six complementary juices work together to support detoxification, cellular hydration, and digestive health.",
    benefits: ["6 complementary superfoods", "Complete cleanse program", "Cellular hydration", "Digestive support", "Value: Under $1 per serving"],
  },
  {
    name: "Can't Beet This",
    desc: "Beet-based superfood for circulation and stamina.",
    tags: ["Energy", "Circulation"],
    cat: "super",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F3a0f4924d0464f2a922332903cdb0f1f?format=webp&width=800&height=1200",
    price: 44.99,
    fullDesc: "Can't Beet This uses the natural nitrates in beets to support blood flow, oxygen delivery, and athletic performance. Perfect for anyone looking to boost energy and stamina.",
    benefits: ["Supports circulation", "Boosts energy naturally", "Improves oxygen delivery", "Athletic performance", "Rich in antioxidants"],
  },
  {
    name: "Green Spectrum (Lemon)",
    desc: "Refreshing greens blend with bright lemon notes.",
    tags: ["Greens", "Daily"],
    cat: "super",
    image: "https://cdn.builder.io/api/v1/image/assets%2Fc6e1cf39d3fd4fad86856535878e1251%2F33a932ede41a49bfadd96b61a13ec180?format=webp&width=800&height=1200",
    price: 54.99,
    fullDesc: "Green Spectrum delivers a complete spectrum of organic greens in one refreshing powder. The lemon flavor makes it easy to incorporate daily greens into your routine without the taste of grass.",
    benefits: ["Complete greens spectrum", "Alkalizing support", "Daily detox support", "Easy to use", "Great-tasting with lemon"],
  },
];

export default function ProductDetail() {
  const { productName } = useParams<{ productName: string }>();
  const navigate = useNavigate();
  const [cartError, setCartError] = useState("");
  const [quantity, setQuantity] = useState(1);

  const product = productList.find(
    (p) => p.name.toLowerCase().replace(/\s+/g, "-") === productName?.toLowerCase()
  );

  useSeo({
    title: product ? `${product.name} | Purium` : "Product Not Found",
    description: product?.desc || "Purium product",
  });

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate("/products")}
            className="btn-gold rounded-full px-6 py-2 text-sm font-medium"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    setCartError("Error 503: API integration required for this function.");
  };

  return (
    <>
      <section className="pt-32 pb-20">
        <div className="container-x">
          <button
            onClick={() => navigate("/products")}
            className="text-[color:var(--forest)] hover:text-[color:var(--gold)] mb-8 flex items-center gap-2"
          >
            ← Back to Products
          </button>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <Reveal>
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[color:var(--sage)]/30 to-[color:var(--forest)]/40">
                <img src={product.image} alt={product.name} className="w-full h-auto" />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <p className="text-xs uppercase tracking-widest text-[color:var(--gold)] mb-2">Purium</p>
                <h1 className="font-display text-5xl mb-4">{product.name}</h1>
                
                <div className="mb-6">
                  <p className="text-3xl font-display text-[color:var(--gold)]">${product.price}</p>
                </div>

                <p className="text-lg text-foreground/80 mb-8 leading-relaxed">{product.fullDesc}</p>

                <div className="mb-10 p-6 rounded-lg bg-[color:var(--forest)]/5 border border-[color:var(--forest)]/20">
                  <h3 className="font-display text-xl mb-4">Key Benefits</h3>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2.5" className="mt-0.5 shrink-0">
                          <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6 flex items-center gap-4">
                  <label className="text-sm font-medium">Quantity:</label>
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-muted"
                    >
                      −
                    </button>
                    <span className="px-6 py-2 border-l border-r border-border">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full btn-gold rounded-full py-3 text-lg font-medium mb-4"
                >
                  Add to Cart
                </button>

                {cartError && (
                  <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                    <p className="text-red-800 font-medium">{cartError}</p>
                  </div>
                )}

                <button
                  onClick={() => window.location.href = "tel:3212178228"}
                  className="w-full border-2 border-[color:var(--forest)] text-[color:var(--forest)] rounded-full py-3 font-medium hover:bg-[color:var(--forest)] hover:text-cream transition"
                >
                  Call to Order
                </button>

                <div className="mt-8 space-y-3 text-sm text-foreground/60">
                  {product.tags.map((tag) => (
                    <div key={tag} className="inline-block px-3 py-1 rounded-full bg-[color:var(--forest)]/10 text-[color:var(--forest)] text-xs mr-2">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[color:var(--cream)]">
        <div className="container-x max-w-3xl">
          <Reveal>
            <h2 className="font-display text-4xl mb-6">Why Choose This Product?</h2>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                This product is part of the Purium ecosystem, designed to work together
                with your wellness routine. Every ingredient is selected for purity, potency,
                and real-world efficacy.
              </p>
              <p>
                USDA Certified Organic. Glyphosate tested. No additives, no fillers —
                just real food nutrition designed to transform your health.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
