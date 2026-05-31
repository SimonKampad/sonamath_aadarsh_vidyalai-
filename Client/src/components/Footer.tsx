import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { Logo } from "./Logo";
import { NAV_LINKS, SCHOOL } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="container mx-auto px-6 py-16 grid gap-12 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo light />
          <p className="text-sm text-white/70 leading-relaxed">
            A nurturing learning environment in the heart of Solapur. Building character,
            curiosity and confidence — one student at a time.
          </p>
          <div className="flex gap-3">
            {[FaFacebookF, FaInstagram, FaYoutube, FaXTwitter].map((Icon, i) => (
              <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[var(--gold)] hover:text-gold-foreground flex items-center justify-center transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-5 text-[var(--gold)]">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/75 hover:text-[var(--gold)] transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-5 text-[var(--gold)]">Contact</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-[var(--gold)] shrink-0" />{SCHOOL.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-[var(--gold)] shrink-0" />{SCHOOL.phone}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-[var(--gold)] shrink-0" />{SCHOOL.email}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 mt-0.5 text-[var(--gold)] shrink-0" />{SCHOOL.hours}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-5 text-[var(--gold)]">Newsletter</h4>
          <p className="text-sm text-white/70 mb-4">Stay updated with notices, events and announcements.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
            />
            <button className="rounded-full bg-gradient-gold text-gold-foreground p-2.5 shadow-gold hover:scale-105 transition" aria-label="Subscribe">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 text-xs text-white/60 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.</span>
          <span>Designed with care for the students of Solapur.</span>
        </div>
      </div>
    </footer>
  );
}
