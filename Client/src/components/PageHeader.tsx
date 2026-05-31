import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export function PageHeader({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 py-20 lg:py-28 relative">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-5">
            <Link to="/" className="flex items-center gap-1 hover:text-[var(--gold)]"><Home className="h-3.5 w-3.5" /> Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[var(--gold)]">{crumb}</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-balance">{title}</h1>
          {subtitle && <p className="mt-5 text-lg text-white/80 max-w-2xl">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
