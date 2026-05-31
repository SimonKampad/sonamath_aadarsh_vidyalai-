import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, Eye, Target, Heart, BookOpen, Users } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";
import principalImg from "@/assets/principal.jpg";
import heroImg from "@/assets/hero-school.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Learn about Sonamata Adarsh Vidyalaya — our history, mission, vision and values shaping students in Solapur." },
    { property: "og:title", content: "About Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "A nurturing school in Solapur with 15+ years of academic excellence." },
  ]}),
  component: AboutPage,
});

const timeline = [
  { year: "2010", title: "Founded", text: "Sonamata Adarsh Vidyalaya opens its doors with 80 students." },
  { year: "2013", title: "Smart Classrooms", text: "Introduced digital learning across all sections." },
  { year: "2017", title: "New Science Block", text: "Expanded campus with modern science & computer labs." },
  { year: "2020", title: "Online Learning", text: "Seamless transition to online classes during pandemic." },
  { year: "2024", title: "1000+ Students", text: "Crossed milestone of nurturing 1000 active students." },
];

const values = [
  { icon: Heart, title: "Compassion", text: "Empathy and kindness towards every individual." },
  { icon: BookOpen, title: "Excellence", text: "Pursuing the highest standards in every effort." },
  { icon: Users, title: "Inclusivity", text: "A safe space for students from every background." },
  { icon: Award, title: "Integrity", text: "Honesty, discipline and accountability always." },
];

function AboutPage() {
  return (
    <Layout>
      <PageHeader crumb="About" title="About Our School" subtitle="Over 15 years of nurturing knowledge, values and confident young minds in Solapur." />

      <section className="py-20 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.img src={heroImg} alt="School building" loading="lazy" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-3xl shadow-elegant w-full object-cover aspect-[4/3]" />
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[var(--gold)]">Our Story</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold leading-tight">A legacy of learning, built by a community.</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Founded in 2010 at 158, Modi Railway Line, Solapur — Sonamata Adarsh Vidyalaya began with a simple promise:
            to deliver education that uplifts the whole child. Today, we proudly serve over a thousand students across
            primary and secondary grades.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our students go on to top colleges, but more importantly, they leave us as kind, curious and confident citizens
            ready to contribute to society.
          </p>
        </motion.div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-2 lg:order-1">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[var(--gold)]">Principal's Message</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-bold leading-tight">"Every child carries a spark — our duty is to help it shine."</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              At Sonamata, we believe education is more than syllabus. It is the patient art of building character, fueling
              curiosity, and giving every child the courage to dream. Our teachers walk alongside each student, celebrating
              small victories and gently guiding through challenges.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I warmly invite parents and students to be part of our growing family.
            </p>
            <div className="mt-6">
              <div className="font-display font-bold text-lg">Dr. R. M. Kulkarni</div>
              <div className="text-sm text-muted-foreground">Principal, Sonamata Adarsh Vidyalaya</div>
            </div>
          </motion.div>
          <motion.img src={principalImg} alt="Principal" loading="lazy" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-1 lg:order-2 rounded-3xl shadow-elegant w-full max-w-md mx-auto object-cover aspect-[4/5]" />
        </div>
      </section>

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="Milestones" title="Our Journey So Far" />
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
          {timeline.map((t, i) => (
            <motion.div key={t.year} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative mb-10 flex lg:items-center gap-6 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
              <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-gradient-gold ring-4 ring-background" />
              <div className="lg:w-1/2 pl-12 lg:pl-0 lg:px-8">
                <div className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-elegant transition">
                  <div className="text-[var(--gold)] font-display font-bold text-2xl">{t.year}</div>
                  <h3 className="mt-1 font-display font-semibold text-lg">{t.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.text}</p>
                </div>
              </div>
              <div className="hidden lg:block lg:w-1/2" />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
          {[{ icon: Eye, title: "Vision", text: "To be a leading institution that nurtures lifelong learners and compassionate leaders of tomorrow." },
            { icon: Target, title: "Mission", text: "Quality education through innovative teaching, character building and an inclusive environment." }].map((it) => (
            <div key={it.title} className="bg-card rounded-3xl p-10 shadow-soft border border-border">
              <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center"><it.icon className="h-7 w-7" /></div>
              <h3 className="mt-5 text-2xl font-display font-bold">{it.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 container mx-auto px-6">
        <SectionTitle eyebrow="Core Values" title="What we stand for" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
              className="text-center bg-card rounded-2xl p-7 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-gold text-gold-foreground flex items-center justify-center"><v.icon className="h-7 w-7" /></div>
              <h3 className="mt-4 font-display font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
