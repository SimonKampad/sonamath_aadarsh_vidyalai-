import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import heroImg from "@/assets/hero-school.jpg";
import classroomImg from "@/assets/classroom.jpg";
import libraryImg from "@/assets/library.jpg";
import computerImg from "@/assets/computer-lab.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import playgroundImg from "@/assets/playground.jpg";
import studentsImg from "@/assets/students.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [
    { title: "Gallery — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Browse photos of our campus, classrooms, sports, events and celebrations." },
    { property: "og:title", content: "Photo Gallery — Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "Glimpses of life at Sonamata." },
  ]}),
  component: GalleryPage,
});

const items = [
  { src: heroImg, cat: "Campus" },
  { src: classroomImg, cat: "Classroom" },
  { src: libraryImg, cat: "Campus" },
  { src: computerImg, cat: "Classroom" },
  { src: scienceImg, cat: "Classroom" },
  { src: playgroundImg, cat: "Sports" },
  { src: studentsImg, cat: "Celebrations" },
  { src: heroImg, cat: "Events" },
  { src: classroomImg, cat: "Events" },
  { src: libraryImg, cat: "Campus" },
  { src: studentsImg, cat: "Celebrations" },
  { src: playgroundImg, cat: "Sports" },
];

const cats = ["All", "Campus", "Classroom", "Sports", "Events", "Celebrations"];

function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const filtered = items.filter((i) => filter === "All" || i.cat === filter);

  return (
    <Layout>
      <PageHeader crumb="Gallery" title="Photo Gallery" subtitle="Moments that make Sonamata special — captured forever." />

      <section className="py-16 container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {cats.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${filter === c ? "bg-gradient-primary text-primary-foreground shadow-soft" : "bg-card border border-border hover:border-[var(--gold)]"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
          <AnimatePresence>
            {filtered.map((it, i) => (
              <motion.div key={`${it.src}-${i}`} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                className="break-inside-avoid cursor-pointer group" onClick={() => setLightbox(it.src)}>
                <div className="relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elegant transition">
                  <img src={it.src} alt={it.cat} loading="lazy" className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                    <span className="text-white text-sm font-semibold">{it.cat}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-6 cursor-zoom-out" onClick={() => setLightbox(null)}>
            <button className="absolute top-6 right-6 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"><X className="h-5 w-5" /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={lightbox} alt="" className="max-h-full max-w-full rounded-2xl shadow-elegant" />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
