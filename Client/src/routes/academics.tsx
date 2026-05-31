import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Lightbulb, Monitor, ClipboardCheck, Calendar } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/academics")({
  head: () => ({ meta: [
    { title: "Academics — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Curriculum, primary & secondary education, smart learning, examinations and academic calendar." },
    { property: "og:title", content: "Academics at Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "A holistic, future-ready academic program for every grade." },
  ]}),
  component: AcademicsPage,
});

const sections = [
  { icon: BookOpen, title: "Curriculum", text: "A balanced, board-aligned curriculum that combines academics with arts, sports and life-skills." },
  { icon: GraduationCap, title: "Primary Education", text: "Foundational learning (Grades 1–5) focused on literacy, numeracy and joyful exploration." },
  { icon: Lightbulb, title: "Secondary Education", text: "Grades 6–10 with deep subject mastery, projects and career awareness." },
  { icon: Monitor, title: "Smart Learning", text: "Interactive boards, e-learning content and flipped classrooms across all grades." },
  { icon: ClipboardCheck, title: "Examination System", text: "Continuous assessment, periodic tests and transparent reporting to parents." },
  { icon: Calendar, title: "Academic Calendar", text: "Well-planned schedule of terms, holidays, events and parent-teacher meetings." },
];

const subjects = ["English", "Marathi", "Hindi", "Mathematics", "Science", "Social Studies", "Computer Science", "Sanskrit", "Physical Education", "Art & Craft", "Music", "Moral Science"];

function AcademicsPage() {
  return (
    <Layout>
      <PageHeader crumb="Academics" title="Academics & Curriculum" subtitle="A future-ready learning experience grounded in strong fundamentals." />

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="Programs" title="What we teach" subtitle="A holistic academic structure designed to bring out the best in every learner." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-card rounded-2xl p-7 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
              <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center"><s.icon className="h-7 w-7" /></div>
              <h3 className="mt-5 font-display font-bold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionTitle center={false} eyebrow="Subjects" title="Our subject palette" subtitle="A comprehensive offering across languages, sciences and the arts." />
            <div className="flex flex-wrap gap-3">
              {subjects.map((s, i) => (
                <motion.span key={s} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                  className="px-4 py-2 rounded-full bg-card border border-border text-sm font-medium hover:border-[var(--gold)] hover:text-primary transition shadow-soft">
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-3xl p-8 border border-border shadow-elegant">
            <h3 className="font-display font-bold text-xl">Academic Calendar Preview</h3>
            <ul className="mt-6 space-y-4">
              {[
                { term: "Term I", date: "June – October", info: "Unit tests, mid-term exam, sports week" },
                { term: "Term II", date: "November – February", info: "Annual Day, science exhibition, model UN" },
                { term: "Final Exams", date: "March", info: "Annual examinations & result declaration" },
                { term: "Summer Break", date: "May – Mid June", info: "Optional summer enrichment camp" },
              ].map((c) => (
                <li key={c.term} className="flex items-start gap-4 pb-4 border-b border-border last:border-0">
                  <div className="h-12 w-12 rounded-xl bg-gradient-gold text-gold-foreground flex items-center justify-center shrink-0"><Calendar className="h-5 w-5" /></div>
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-display font-semibold">{c.term}</span>
                      <span className="text-xs text-muted-foreground">{c.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{c.info}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Layout>
  );
}
