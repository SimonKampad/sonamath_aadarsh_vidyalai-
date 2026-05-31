import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Music, Trophy, Heart, Palette, FlaskConical, Globe, Drama, Sparkles } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";
import studentsImg from "@/assets/students.jpg";
import playgroundImg from "@/assets/playground.jpg";
import classroomImg from "@/assets/classroom.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import libraryImg from "@/assets/library.jpg";
import computerImg from "@/assets/computer-lab.jpg";

export const Route = createFileRoute("/activities")({
  head: () => ({ meta: [
    { title: "Activities — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Annual day, sports day, yoga, art, debates, science fair, cultural events and educational tours." },
    { property: "og:title", content: "Student Activities — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "A vibrant calendar of co-curricular experiences." },
  ]}),
  component: ActivitiesPage,
});

const activities = [
  { icon: Sparkles, title: "Annual Day", text: "A grand celebration of student talent across music, dance and drama." },
  { icon: Trophy, title: "Sports Day", text: "Inter-house athletics meet with track, field and team events." },
  { icon: Heart, title: "Yoga & Wellness", text: "Daily morning yoga and mindfulness sessions for every grade." },
  { icon: Palette, title: "Art & Craft", text: "Weekly studio time exploring painting, sculpture and crafts." },
  { icon: Drama, title: "Debate Competitions", text: "Inter-school debates building confidence and critical thinking." },
  { icon: FlaskConical, title: "Science Fair", text: "Annual exhibition of student-led science and innovation projects." },
  { icon: Music, title: "Cultural Events", text: "Festivals of India celebrated together as one big family." },
  { icon: Globe, title: "Educational Tours", text: "Curated trips to museums, heritage sites and industries." },
];

const gallery = [studentsImg, playgroundImg, classroomImg, scienceImg, libraryImg, computerImg];

function ActivitiesPage() {
  return (
    <Layout>
      <PageHeader crumb="Activities" title="Student Activities" subtitle="Beyond academics — a calendar full of opportunities to learn, play, perform and grow." />

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="What we do" title="A vibrant year-round calendar" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
              <div className="h-12 w-12 rounded-xl bg-gradient-gold text-gold-foreground flex items-center justify-center"><a.icon className="h-6 w-6" /></div>
              <h3 className="mt-4 font-display font-bold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <SectionTitle eyebrow="Glimpses" title="Moments from our campus" />
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
            {gallery.map((img, i) => (
              <motion.img key={i} src={img} alt="Activity" loading="lazy" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`w-full rounded-2xl shadow-soft hover:shadow-elegant hover:scale-[1.02] transition object-cover ${i % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}`} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
