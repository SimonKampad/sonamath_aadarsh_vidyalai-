import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Monitor, Beaker, Sparkles, Trophy, ShieldCheck, Bus, Droplets, HeartPulse } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import libraryImg from "@/assets/library.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import computerImg from "@/assets/computer-lab.jpg";
import classroomImg from "@/assets/classroom.jpg";
import playgroundImg from "@/assets/playground.jpg";
import heroImg from "@/assets/hero-school.jpg";
import studentsImg from "@/assets/students.jpg";

export const Route = createFileRoute("/facilities")({
  head: () => ({ meta: [
    { title: "Facilities — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Modern library, smart classrooms, science & computer labs, sports ground, transport and more." },
    { property: "og:title", content: "Campus Facilities — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "Spaces designed to inspire curiosity, creativity and confidence." },
    { property: "og:image", content: libraryImg },
  ]}),
  component: FacilitiesPage,
});

const facilities = [
  { img: libraryImg, icon: BookOpen, title: "Library", desc: "Over 10,000 books across fiction, reference and competitive exam material." },
  { img: computerImg, icon: Monitor, title: "Computer Lab", desc: "Modern desktops with high-speed internet and child-safe browsing." },
  { img: scienceImg, icon: Beaker, title: "Science Lab", desc: "Fully equipped physics, chemistry and biology labs for hands-on learning." },
  { img: classroomImg, icon: Sparkles, title: "Smart Classrooms", desc: "Interactive boards and digital content across every classroom." },
  { img: playgroundImg, icon: Trophy, title: "Sports Ground", desc: "Spacious grounds for cricket, football, kho-kho and athletics." },
  { img: heroImg, icon: ShieldCheck, title: "CCTV Security", desc: "24x7 surveillance and trained security staff at every gate." },
  { img: heroImg, icon: Bus, title: "Transportation", desc: "Safe, GPS-tracked school buses covering major routes in Solapur." },
  { img: studentsImg, icon: Droplets, title: "Drinking Water", desc: "RO-purified drinking water stations on every floor." },
  { img: classroomImg, icon: HeartPulse, title: "Medical Support", desc: "On-site nurse and tie-up with leading hospitals nearby." },
];

function FacilitiesPage() {
  return (
    <Layout>
      <PageHeader crumb="Facilities" title="Our Campus Facilities" subtitle="A safe, modern and inspiring environment built around the needs of every learner." />

      <section className="py-24 container mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {facilities.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
              <div className="relative overflow-hidden h-52">
                <img src={f.img} alt={f.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 h-11 w-11 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-primary shadow-soft">
                  <f.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
