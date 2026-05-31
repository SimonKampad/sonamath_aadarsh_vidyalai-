import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Download, BookOpen, ClipboardList, Bell, Clock, Shield, FileText } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/parent-corner")({
  head: () => ({ meta: [
    { title: "Parent Corner — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Notices, homework, exam schedule, downloads, school timing and rules for parents." },
    { property: "og:title", content: "Parent Corner — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "Everything parents need, in one place." },
  ]}),
  component: ParentCornerPage,
});

const downloads = [
  { name: "School Calendar 2025–26", type: "PDF · 1.2 MB" },
  { name: "Class 1–5 Booklist", type: "PDF · 480 KB" },
  { name: "Class 6–10 Booklist", type: "PDF · 520 KB" },
  { name: "Uniform Guidelines", type: "PDF · 220 KB" },
  { name: "Bus Route Information", type: "PDF · 750 KB" },
  { name: "Leave Application Form", type: "PDF · 110 KB" },
];

const rules = [
  { q: "School Timings", a: "Monday – Friday: 8:00 AM – 2:30 PM. Saturday: 8:00 AM – 12:30 PM." },
  { q: "Uniform & Grooming", a: "Students must arrive in clean, pressed uniforms with school ID and proper grooming." },
  { q: "Attendance Policy", a: "Minimum 80% attendance is mandatory. Inform the class teacher in case of absence." },
  { q: "Code of Conduct", a: "Respect for teachers, peers and property. No mobile phones permitted on campus." },
  { q: "Homework Submission", a: "Daily homework must be submitted on time. Parents to sign the homework diary." },
  { q: "Communication", a: "Use the school diary or schedule a meeting with the class teacher for any concerns." },
];

function ParentCornerPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Layout>
      <PageHeader crumb="Parent Corner" title="Parent Corner" subtitle="Notices, downloads and important information — designed to keep parents informed and involved." />

      <section className="py-20 container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Bell, title: "Circular Notices", text: "Latest announcements and circulars" },
          { icon: BookOpen, title: "Homework", text: "Daily homework, project work" },
          { icon: ClipboardList, title: "Exam Schedule", text: "Term-wise exam timetables" },
          { icon: Clock, title: "School Timing", text: "Daily, holiday & event hours" },
        ].map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
            <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center"><c.icon className="h-6 w-6" /></div>
            <h3 className="mt-4 font-display font-bold">{c.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
          </motion.div>
        ))}
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6">
          <SectionTitle eyebrow="Downloads" title="Important documents" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {downloads.map((d, i) => (
              <motion.a key={d.name} href="#" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group bg-card rounded-2xl p-5 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-gold text-gold-foreground flex items-center justify-center"><FileText className="h-6 w-6" /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{d.name}</div>
                  <div className="text-xs text-muted-foreground">{d.type}</div>
                </div>
                <Download className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-y-0.5 transition" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 container mx-auto px-6">
        <SectionTitle eyebrow="Rules & Regulations" title="What every parent should know" />
        <div className="max-w-3xl mx-auto space-y-3">
          {rules.map((r, i) => (
            <div key={r.q} className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition">
                <span className="font-display font-semibold flex items-center gap-3"><Shield className="h-4 w-4 text-[var(--gold)]" /> {r.q}</span>
                <ChevronDown className={`h-5 w-5 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{r.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
