import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[color:var(--charcoal)]/90 backdrop-blur-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 2c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11Z"
              stroke="var(--gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M12 6v14" stroke="var(--gold)" strokeWidth="1.2" />
          </svg>
          <span className={`font-display text-lg tracking-wide transition-colors ${scrolled ? "text-white" : "text-black"}`}>
            Wellness Fusion
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? "text-[color:var(--gold)]"
                    : scrolled ? "text-white/85 hover:text-[color:var(--gold)]" : "text-black/85 hover:text-[color:var(--gold)]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="tel:3212178228"
            className="btn-gold rounded-full px-5 py-2 text-sm font-medium"
          >
            Book Now
          </a>
        </nav>

        <button
          className={`md:hidden transition-colors ${scrolled ? "text-white" : "text-black"}`}
          aria-label="Open menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[color:var(--charcoal)]/95 backdrop-blur-md border-t border-white/10">
          <div className="container-x py-6 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-black text-lg"
              >
                {l.label}
              </Link>
            ))}
            <a href="tel:3212178228" className="btn-gold rounded-full px-5 py-2 text-sm font-medium text-center">
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
