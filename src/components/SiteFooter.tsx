import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-[color:var(--charcoal)] text-cream pt-16 pb-8 mt-24">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 2c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z" stroke="var(--gold)" strokeWidth="1.5" />
            </svg>
            <span className="font-display text-xl">Wellness Fusion</span>
          </div>
          <p className="text-sm text-cream/70 max-w-xs">
            Heal. Nourish. Transform. Holistic wellness with Michael Iadarola, LMT in Orlando, FL.
          </p>
        </div>

        <nav className="flex flex-col gap-2 text-sm">
          <h4 className="font-display text-[color:var(--gold)] mb-2">Explore</h4>
          <Link to="/" className="hover:text-[color:var(--gold)]">Home</Link>
          <Link to="/about" className="hover:text-[color:var(--gold)]">About</Link>
          <Link to="/services" className="hover:text-[color:var(--gold)]">Services</Link>
          <Link to="/products" className="hover:text-[color:var(--gold)]">Products</Link>
        </nav>

        <div className="text-sm space-y-2">
          <h4 className="font-display text-[color:var(--gold)] mb-2">Contact</h4>
          <p>Michael Iadarola, LMT</p>
          <p>Orlando, FL 32803-7086</p>
          <p>
            <a href="tel:3212178228" className="hover:text-[color:var(--gold)]">321-217-8228</a>
          </p>
          <p className="text-cream/70">Mon–Fri · 9:00 AM – 5:00 PM</p>
          <a
            href="https://www.facebook.com/michael.iadarola"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 mt-2 hover:text-[color:var(--gold)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
            </svg>
            Facebook
          </a>
        </div>
      </div>

      <div className="container-x mt-12 pt-6 border-t border-white/10 text-xs text-cream/60 flex flex-wrap justify-between gap-2">
        <span>© 2026 Wellness Fusion. All rights reserved.</span>
        <span>NPI #1003160268</span>
      </div>
    </footer>
  );
}
