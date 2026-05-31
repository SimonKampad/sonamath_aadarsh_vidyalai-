import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Linkedin, Mail, Award } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { FACULTY } from "@/data/site";

export const Route = createFileRoute("/faculty")({
  head: () => ({ meta: [
    { title: "Our Faculty — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Meet our experienced and dedicated faculty members shaping young minds at Sonamata." },
    { property: "og:title", content: "Faculty — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "Passionate educators committed to student success." },
  ]}),
  component: FacultyPage,
});

const colors = ["from-blue-500 to-indigo-500", "from-rose-500 to-pink-500", "from-amber-500 to-orange-500", "from-emerald-500 to-teal-500", "from-violet-500 to-purple-500", "from-cyan-500 to-sky-500"];

function FacultyPage() {
  return (
    <Layout>
      <PageHeader crumb="Faculty" title="Our Faculty" subtitle="A team of passionate educators committed to bringing out the best in every student." />

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="Meet our team" title="The teachers behind every success story" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
              <div className={`h-40 bg-gradient-to-br ${colors[i % colors.length]} flex items-center justify-center relative`}>
                <div className="h-24 w-24 rounded-full bg-white/90 backdrop-blur flex items-center justify-center font-display font-bold text-3xl text-primary shadow-elegant">
                  {f.name.split(" ").map((n) => n[0]).slice(0, 2).join("").replace(/^Mr|^Mrs|^Ms/i, "")}
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-display font-bold">{f.name}</h3>
                <div className="text-sm text-primary font-medium mt-0.5">{f.subject}</div>
                <div className="mt-3 text-xs text-muted-foreground">{f.qualification} · {f.experience}</div>
                <div className="mt-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <a href="#" className="h-8 w-8 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"><Linkedin className="h-3.5 w-3.5" /></a>
                  <a href="#" className="h-8 w-8 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"><Mail className="h-3.5 w-3.5" /></a>
                  <a href="#" className="h-8 w-8 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"><Award className="h-3.5 w-3.5" /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
