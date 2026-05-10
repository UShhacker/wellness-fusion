import { Reveal } from "../components/Reveal";
import { useSeo } from "../lib/seo";

export default function Contact() {
  useSeo({
    title: "Contact Michael Iadarola | Wellness Fusion Orlando",
    description: "Get in touch with Michael Iadarola, LMT at Wellness Fusion in Orlando, FL. Schedule a consultation or ask questions about services.",
  });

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
          <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-7xl text-balance">Let's Start Your Transformation</h1>
          <p className="mt-6 max-w-2xl mx-auto text-cream/75">
            Whether you have questions about services, products, or just want to chat about your wellness goals — we're here to help.
          </p>
        </div>
      </section>

      <section className="py-24 container-x">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <Reveal>
            <div>
              <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">Contact Info</p>
              <h2 className="font-display text-4xl mb-8">Reach Out</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl mb-2">Phone</h3>
                  <a href="tel:3212178228" className="text-lg text-[color:var(--gold)] hover:underline">
                    (321) 217-8228
                  </a>
                  <p className="text-sm text-foreground/60 mt-1">Call or text anytime</p>
                </div>

                <div>
                  <h3 className="font-display text-xl mb-2">Location</h3>
                  <p className="text-foreground/80">
                    Orlando, FL 32803
                  </p>
                  <p className="text-sm text-foreground/60 mt-2">NPI: 1003160268</p>
                </div>

                <div>
                  <h3 className="font-display text-xl mb-2">Hours</h3>
                  <div className="space-y-1 text-sm text-foreground/80">
                    <p>Monday – Friday: 9:00 AM – 5:00 PM</p>
                    <p>Saturday & Sunday: Closed</p>
                  </div>
                </div>

                <div className="pt-8">
                  <a href="tel:3212178228" className="inline-block btn-gold rounded-full px-8 py-3 font-medium">
                    Book a Session
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3486.0843969693166!2d-81.37914!3d28.538936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e76b5f5e5e5e5d%3A0x1234567890abcdef!2sOrlando%2C%20FL%2032803!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-[color:var(--cream)]">
        <div className="container-x max-w-3xl">
          <Reveal className="text-center mb-12">
            <p className="uppercase tracking-widest text-xs text-[color:var(--gold)] mb-3">What To Expect</p>
            <h2 className="font-display text-4xl mb-6">Your First Consultation</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            <Reveal delay={0.05}>
              <div className="rounded-lg border border-border bg-card p-6">
                <div className="font-display text-4xl text-[color:var(--gold)] mb-4">01</div>
                <h3 className="font-display text-xl mb-3">Assessment</h3>
                <p className="text-foreground/75">
                  We listen. Your story, your goals, your challenges — all of it matters to understanding how to help.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-lg border border-border bg-card p-6">
                <div className="font-display text-4xl text-[color:var(--gold)] mb-4">02</div>
                <h3 className="font-display text-xl mb-3">Planning</h3>
                <p className="text-foreground/75">
                  A personalized plan combining movement, nutrition, and mindset — tailored specifically for you.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-lg border border-border bg-card p-6">
                <div className="font-display text-4xl text-[color:var(--gold)] mb-4">03</div>
                <h3 className="font-display text-xl mb-3">Support</h3>
                <p className="text-foreground/75">
                  Ongoing guidance to keep you on track and adjusting as you progress toward your goals.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[color:var(--gold)] text-center text-white">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl mb-8">Ready to Transform Your Health?</h2>
          <a href="tel:3212178228" className="inline-block rounded-full bg-white text-[color:var(--gold)] px-8 py-3 font-medium hover:scale-105 transition-transform">
            Call Now: (321) 217-8228
          </a>
        </Reveal>
      </section>
    </>
  );
}
