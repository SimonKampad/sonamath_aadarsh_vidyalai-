import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { NAV_LINKS, SCHOOL } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-xs">
        <div className="container mx-auto px-6 py-2 flex justify-between items-center">
          <span className="opacity-80">Welcome to {SCHOOL.name} · {SCHOOL.address}</span>
          <a href={`tel:${SCHOOL.phone}`} className="flex items-center gap-2 hover:text-[var(--gold)] transition">
            <Phone className="h-3.5 w-3.5" /> {SCHOOL.phone}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-soft border-b border-border/60"
            : "bg-background/95 border-b border-transparent"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 h-16 lg:h-20 flex items-center justify-between">
          <Logo />

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className="relative px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition group"
                  activeProps={{ className: "text-primary" }}
                >
                  {l.label}
                  <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gradient-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground font-semibold px-5 py-2.5 text-sm shadow-gold hover:scale-105 transition-transform"
            >
              Admissions Open
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md hover:bg-muted transition"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-border bg-background"
            >
              <ul className="px-4 py-3 space-y-1">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-sm font-medium text-foreground/80 hover:bg-muted hover:text-primary"
                      activeProps={{ className: "bg-muted text-primary" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admissions"
                    onClick={() => setOpen(false)}
                    className="block mt-2 text-center rounded-full bg-gradient-gold text-gold-foreground font-semibold px-5 py-2.5 text-sm shadow-gold"
                  >
                    Admissions Open
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
