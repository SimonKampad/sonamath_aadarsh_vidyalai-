import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, FileText, Download, ChevronDown, GraduationCap, IndianRupee, Calendar } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/admissions")({
  head: () => ({ meta: [
    { title: "Admissions 2025–26 — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Admission process, eligibility, documents required, fee details and online inquiry form." },
    { property: "og:title", content: "Admissions Open — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "Begin your child's journey at Solapur's leading school." },
  ]}),
  component: AdmissionsPage,
});

const steps = [
  { n: "01", title: "Inquiry", text: "Submit the inquiry form online or visit the school office." },
  { n: "02", title: "Form Submission", text: "Collect & submit the application form with required documents." },
  { n: "03", title: "Interaction", text: "An informal interaction with parent and child." },
  { n: "04", title: "Confirmation", text: "Pay admission fee and complete enrollment." },
];

const docs = [
  "Birth Certificate (original + copy)",
  "Previous school's Transfer Certificate",
  "Latest report card / progress card",
  "Aadhaar card of the student",
  "Parent ID proof and address proof",
  "4 passport size photographs",
];

const faqs = [
  { q: "When does admission begin?", a: "Admissions for 2025–26 are open from January till seats are filled." },
  { q: "What is the age criteria for Class 1?", a: "Child must have completed 5 years 10 months as on 1st June." },
  { q: "Is there an entrance test?", a: "No formal test — we conduct a friendly interaction for grades 2 and above." },
  { q: "Are scholarships available?", a: "Yes, merit and need-based scholarships are reviewed annually." },
];

function AdmissionsPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Layout>
      <PageHeader crumb="Admissions" title="Admissions 2025–26" subtitle="Join the Sonamata family — a learning home that has nurtured generations of Solapur." />

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="How it works" title="Admission Process" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative bg-card rounded-2xl p-7 border border-border shadow-soft hover:shadow-elegant transition">
              <div className="absolute -top-5 left-7 text-5xl font-display font-bold text-[var(--gold)]/30">{s.n}</div>
              <div className="pt-6">
                <h3 className="font-display font-bold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-3 gap-8">
          {[
            { icon: GraduationCap, title: "Eligibility", points: ["Class 1: 5y 10m completed by 1st June", "Class 2 onwards: appropriate age + previous TC", "Open to students of all backgrounds"] },
            { icon: FileText, title: "Required Documents", points: docs.slice(0, 4) },
            { icon: IndianRupee, title: "Fee Information", points: ["Admission Fee: ₹5,000 (one-time)", "Tuition: as per grade slab", "Transport & books: optional", "Sibling discount available"] },
          ].map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
              className="bg-card rounded-3xl p-8 border border-border shadow-soft">
              <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center"><c.icon className="h-7 w-7" /></div>
              <h3 className="mt-5 font-display font-bold text-xl">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-[var(--gold)] mt-0.5 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Inquiry form + FAQ */}
      <section className="py-24 container mx-auto px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <SectionTitle center={false} eyebrow="Get in touch" title="Admission Inquiry" subtitle="Tell us about your child — our admission counselor will reach out within 24 hours." />
          <form onSubmit={(e) => e.preventDefault()} className="bg-card rounded-3xl p-8 border border-border shadow-elegant space-y-4">
            {[
              { label: "Parent Name", type: "text" },
              { label: "Student Name", type: "text" },
              { label: "Phone Number", type: "tel" },
              { label: "Email Address", type: "email" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-sm font-medium">{f.label}</label>
                <input type={f.type} required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium">Class Seeking Admission</label>
              <select className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                {Array.from({ length: 10 }, (_, i) => <option key={i}>Class {i + 1}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea rows={4} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <button className="w-full rounded-full bg-gradient-primary text-primary-foreground font-semibold py-3.5 shadow-elegant hover:scale-[1.02] transition">
              Submit Inquiry
            </button>
            <button type="button" className="w-full rounded-full border border-border font-semibold py-3 inline-flex items-center justify-center gap-2 hover:bg-muted transition">
              <Download className="h-4 w-4" /> Download Prospectus
            </button>
          </form>
        </div>

        <div>
          <SectionTitle center={false} eyebrow="Questions?" title="Frequently Asked Questions" />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="bg-card rounded-2xl border border-border overflow-hidden shadow-soft">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition">
                  <span className="font-display font-semibold pr-4">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="mt-6 p-5 rounded-2xl bg-gradient-primary text-primary-foreground flex items-start gap-3">
            <Calendar className="h-5 w-5 text-[var(--gold)] mt-0.5" />
            <div className="text-sm">
              <div className="font-semibold">Office Visiting Hours</div>
              <div className="text-white/80">Mon – Sat · 9:00 AM to 1:00 PM</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
