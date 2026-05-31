import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  ArrowRight, GraduationCap, Eye, Target, Users, Monitor, Beaker,
  Trophy, Heart, ShieldCheck, BookOpen, Bus, Bell, Sparkles, Quote, Palette, Music, Dumbbell, FlaskConical,
} from "lucide-react";

import { Layout } from "@/components/Layout";
import { SectionTitle } from "@/components/SectionTitle";
import { Counter } from "@/components/Counter";
import { NOTICES, STATS, TESTIMONIALS } from "@/data/site";

import heroImg from "@/assets/hero-school.jpg";
import principalImg from "@/assets/principal.jpg";
import classroomImg from "@/assets/classroom.jpg";
import libraryImg from "@/assets/library.jpg";
import computerImg from "@/assets/computer-lab.jpg";
import scienceImg from "@/assets/science-lab.jpg";
import playgroundImg from "@/assets/playground.jpg";
import studentsImg from "@/assets/students.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sonamata Adarsh Vidyalaya — Solapur | Inspiring Bright Futures" },
      { name: "description", content: "Welcome to Sonamata Adarsh Vidyalaya, Solapur. Premier school inspiring knowledge, discipline & bright futures. Admissions open." },
      { property: "og:title", content: "Sonamata Adarsh Vidyalaya — Solapur" },
      { property: "og:description", content: "Inspiring Knowledge, Discipline & Bright Futures." },
    ],
  }),
  component: HomePage,
});

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.08 } }),
};

function HomePage() {
  return (
    <Layout>
      <Hero />
      <AboutPreview />
      <VisionMission />
      <WhyChoose />
      <Stats />
      <NoticeBoard />
      <FacilitiesPreview />
      <Activities />
      <Testimonials />
      <CTA />
    </Layout>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden h-[92vh] min-h-[600px] flex items-center text-white">
      <img src={heroImg} alt="Sonamata Adarsh Vidyalaya campus" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover -z-10" />
      <div className="absolute inset-0 bg-gradient-hero -z-10" />
      <div className="absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at top, transparent 30%, oklch(0.18 0.08 264 / 0.6) 100%)" }} />

      {/* floating orbs */}
      <motion.div className="absolute top-24 left-[10%] h-24 w-24 rounded-full bg-[var(--gold)]/30 blur-2xl"
        animate={{ y: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity }} />
      <motion.div className="absolute bottom-32 right-[8%] h-40 w-40 rounded-full bg-primary-glow/30 blur-3xl"
        animate={{ y: [0, -25, 0] }} transition={{ duration: 7, repeat: Infinity }} />

      <div className="container mx-auto px-6 relative">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-3xl">
          <motion.span variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-sm">
            <Sparkles className="h-4 w-4 text-[var(--gold)]" /> Admissions Open for 2025–26
          </motion.span>
          <motion.h1 variants={fadeUp} custom={1} className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] text-balance">
            Welcome to <span className="bg-gradient-to-r from-[var(--gold)] to-yellow-200 bg-clip-text text-transparent">Sonamata Adarsh Vidyalaya</span>
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
            Inspiring Knowledge, Discipline & Bright Futures — a nurturing campus where every child grows with confidence.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="mt-10 flex flex-wrap gap-4">
            <Link to="/about" className="group inline-flex items-center gap-2 rounded-full bg-white text-primary font-semibold px-7 py-3.5 shadow-elegant hover:shadow-gold transition-all hover:scale-[1.03]">
              Explore Campus <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </Link>
            <Link to="/admissions" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground font-semibold px-7 py-3.5 shadow-gold hover:scale-[1.03] transition-all">
              Admission Open
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT PREVIEW ---------------- */
function AboutPreview() {
  return (
    <section className="py-24 container mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
      <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
        <div className="absolute -inset-6 bg-gradient-gold/20 rounded-3xl blur-2xl" />
        <img src={principalImg} alt="Principal" loading="lazy" width={800} height={1024} className="relative rounded-3xl shadow-elegant w-full max-w-md mx-auto object-cover aspect-[4/5]" />
        <div className="absolute -bottom-6 -right-2 lg:right-12 bg-card rounded-2xl shadow-elegant p-4 flex items-center gap-3 border border-border">
          <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground"><GraduationCap className="h-6 w-6" /></div>
          <div>
            <div className="font-display font-bold text-foreground">15+ Years</div>
            <div className="text-xs text-muted-foreground">of academic excellence</div>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[var(--gold)]">About Our School</span>
        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-balance leading-tight">A place where curiosity grows into character.</h2>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          Sonamata Adarsh Vidyalaya, located in the heart of Solapur, has been shaping young minds for over a decade.
          Our holistic approach blends academic rigour, modern facilities and timeless values to prepare students for life.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          From smart classrooms and well-equipped labs to vibrant cultural and sports activities, we offer a nurturing
          environment that encourages every child to discover their unique potential.
        </p>
        <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
          Read More <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}

/* ---------------- VISION & MISSION ---------------- */
function VisionMission() {
  const items = [
    { icon: Eye, title: "Our Vision", text: "To be a leading institution that nurtures lifelong learners, principled citizens and compassionate leaders of tomorrow." },
    { icon: Target, title: "Our Mission", text: "To deliver quality education through innovative teaching, character building and a safe, inclusive environment." },
  ];
  return (
    <section className="py-24 bg-muted/40">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Our Purpose" title="Vision & Mission" subtitle="Guided by clear values, we strive to inspire excellence in every student." />
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((it, i) => (
            <motion.div key={it.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-card rounded-3xl p-8 lg:p-10 shadow-soft hover:shadow-elegant transition-all border border-border overflow-hidden">
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-gold opacity-10 group-hover:opacity-25 transition" />
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground shadow-soft group-hover:scale-110 transition-transform">
                  <it.icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-2xl font-display font-bold">{it.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{it.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY CHOOSE ---------------- */
function WhyChoose() {
  const items = [
    { icon: Users, title: "Experienced Teachers", desc: "Dedicated educators with years of subject expertise." },
    { icon: Monitor, title: "Smart Classrooms", desc: "Interactive digital learning for every grade." },
    { icon: Beaker, title: "Modern Labs", desc: "Well-equipped science and computer laboratories." },
    { icon: Trophy, title: "Sports & Athletics", desc: "Spacious grounds and dedicated coaching." },
    { icon: Heart, title: "Discipline & Values", desc: "Building character alongside academics." },
    { icon: ShieldCheck, title: "Safe Campus", desc: "CCTV-monitored, secure and child-friendly." },
  ];
  return (
    <section className="py-24 container mx-auto px-6">
      <SectionTitle eyebrow="Why Choose Us" title="An education that goes beyond textbooks" subtitle="Six reasons families across Solapur trust Sonamata with their children's future." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group relative bg-card rounded-2xl p-7 border border-border hover:border-[var(--gold)]/50 hover:-translate-y-1 transition-all shadow-soft hover:shadow-elegant">
            <div className="h-14 w-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
              <it.icon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display font-bold text-lg">{it.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
function Stats() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
      <div className="container mx-auto px-6 relative grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-[var(--gold)]">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-sm sm:text-base text-white/80 uppercase tracking-wider">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- NOTICE BOARD ---------------- */
function NoticeBoard() {
  return (
    <section className="py-24 container mx-auto px-6">
      <SectionTitle eyebrow="Latest Updates" title="Notice Board" subtitle="Stay informed with the latest announcements from our school." />
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {NOTICES.map((n, i) => (
          <motion.div key={n.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group bg-card rounded-2xl p-6 border-l-4 border-[var(--gold)] shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">{n.tag}</span>
              <Bell className="h-4 w-4 text-[var(--gold)]" />
            </div>
            <div className="text-xs text-muted-foreground">{n.date}</div>
            <h3 className="mt-2 font-display font-semibold leading-snug group-hover:text-primary transition">{n.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FACILITIES PREVIEW ---------------- */
function FacilitiesPreview() {
  const items = [
    { img: libraryImg, title: "Library", icon: BookOpen },
    { img: scienceImg, title: "Science Lab", icon: Beaker },
    { img: computerImg, title: "Computer Lab", icon: Monitor },
    { img: playgroundImg, title: "Playground", icon: Trophy },
    { img: classroomImg, title: "Smart Classes", icon: Sparkles },
    { img: heroImg, title: "Transportation", icon: Bus },
  ];
  return (
    <section className="py-24 bg-muted/40">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Our Campus" title="World-Class Facilities" subtitle="Spaces designed to inspire learning, creativity and play." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div key={it.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elegant transition-all">
              <img src={it.img} alt={it.title} loading="lazy" className="h-64 w-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-center gap-3 text-white">
                <div className="h-11 w-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center"><it.icon className="h-5 w-5 text-[var(--gold)]" /></div>
                <h3 className="font-display font-bold text-lg">{it.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/facilities" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            Explore All Facilities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ACTIVITIES ---------------- */
function Activities() {
  const items = [
    { icon: Music, title: "Dance & Music", color: "from-pink-500 to-rose-500" },
    { icon: Dumbbell, title: "Sports", color: "from-blue-500 to-cyan-500" },
    { icon: Heart, title: "Yoga & Wellness", color: "from-emerald-500 to-teal-500" },
    { icon: Sparkles, title: "Cultural Programs", color: "from-amber-500 to-orange-500" },
    { icon: Palette, title: "Art & Drawing", color: "from-violet-500 to-purple-500" },
    { icon: FlaskConical, title: "Science Exhibition", color: "from-indigo-500 to-blue-500" },
  ];
  return (
    <section className="py-24 container mx-auto px-6">
      <SectionTitle eyebrow="Beyond the Classroom" title="Student Activities" subtitle="A vibrant calendar of co-curricular experiences that build all-rounded personalities." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group relative rounded-2xl p-7 bg-card border border-border hover:-translate-y-1 transition-all shadow-soft hover:shadow-elegant overflow-hidden">
            <div className={`absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gradient-to-br ${it.color} opacity-15 group-hover:opacity-30 transition`} />
            <div className={`relative h-14 w-14 rounded-2xl bg-gradient-to-br ${it.color} text-white flex items-center justify-center shadow-soft`}>
              <it.icon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display font-bold text-lg">{it.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Engaging programs that ignite passion and creativity in every student.</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  return (
    <section className="py-24 bg-muted/40">
      <div className="container mx-auto px-6">
        <SectionTitle eyebrow="Voices of our Community" title="What parents & students say" />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4500 }}
          loop
          pagination={{ clickable: true }}
          spaceBetween={24}
          breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="!pb-14"
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.name}>
              <div className="bg-card rounded-2xl p-7 border border-border shadow-soft h-full flex flex-col">
                <Quote className="h-8 w-8 text-[var(--gold)]" />
                <p className="mt-4 text-foreground/90 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="mt-6 pt-5 border-t border-border flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center font-display font-bold">{t.name.charAt(0)}</div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <section className="py-20 container mx-auto px-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-primary text-primary-foreground p-10 lg:p-16 shadow-elegant">
        <img src={studentsImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative max-w-2xl">
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-[var(--gold)]">Admissions 2025–26</span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight text-balance">
            Give your child the best education for a brighter tomorrow.
          </h2>
          <p className="mt-4 text-white/85 max-w-xl">
            Limited seats available. Begin your child's journey at Solapur's most caring learning community.
          </p>
          <Link to="/admissions" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground font-semibold px-7 py-3.5 shadow-gold hover:scale-105 transition">
            Apply for Admission <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
