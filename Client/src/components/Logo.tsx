import { Link } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { SCHOOL } from "@/data/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-gold rounded-xl blur-md opacity-50 group-hover:opacity-80 transition" />
        <div className="relative h-11 w-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-soft ring-2 ring-[var(--gold)]/40">
          <GraduationCap className="h-6 w-6 text-primary-foreground" />
        </div>
      </div>
      <div className="leading-tight">
        <div className={`font-display font-bold text-[15px] sm:text-base ${light ? "text-white" : "text-foreground"}`}>
          {SCHOOL.name}
        </div>
        <div className={`text-[11px] uppercase tracking-widest ${light ? "text-white/70" : "text-muted-foreground"}`}>
          Solapur · Est. 2010
        </div>
      </div>
    </Link>
  );
}
