import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { SCHOOL } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us — Sonamata Adarsh Vidyalaya, Solapur" },
    { name: "description", content: "Get in touch with Sonamata Adarsh Vidyalaya — address, phone, email and visiting hours." },
    { property: "og:title", content: "Contact Sonamata Adarsh Vidyalaya" },
    { property: "og:description", content: "We're here to answer your questions." },
  ]}),
  component: ContactPage,
});

function ContactPage() {
  const cards = [
    { icon: MapPin, title: "Visit Us", lines: [SCHOOL.address] },
    { icon: Phone, title: "Call Us", lines: [SCHOOL.phone, SCHOOL.altPhone] },
    { icon: Mail, title: "Email Us", lines: [SCHOOL.email] },
    { icon: Clock, title: "Working Hours", lines: [SCHOOL.hours, "Sunday: Closed"] },
  ];

  return (
    <Layout>
      <PageHeader crumb="Contact" title="Get in Touch" subtitle="We'd love to hear from you. Reach out for admissions, queries or a campus visit." />

      <section className="py-20 container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.06 }}
            className="bg-card rounded-2xl p-6 border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center"><c.icon className="h-7 w-7" /></div>
            <h3 className="mt-4 font-display font-bold">{c.title}</h3>
            {c.lines.map((l) => <p key={l} className="text-sm text-muted-foreground mt-1">{l}</p>)}
          </motion.div>
        ))}
      </section>

      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionTitle center={false} eyebrow="Send a message" title="We'd love to hear from you" />
            <form onSubmit={(e) => e.preventDefault()} className="bg-card rounded-3xl p-8 border border-border shadow-elegant space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <input required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <input type="tel" required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" required className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-sm font-medium">Subject</label>
                <input className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea rows={5} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-7 py-3.5 shadow-elegant hover:scale-[1.02] transition">
                Send Message <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-border shadow-elegant aspect-[4/3]">
              <iframe
                title="School location"
                src="https://www.google.com/maps?q=Solapur,Maharashtra,India&output=embed"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
            <div className="bg-card rounded-2xl p-6 border border-border shadow-soft">
              <h4 className="font-display font-bold">Follow us</h4>
              <p className="text-sm text-muted-foreground mt-1">Stay connected with our school community.</p>
              <div className="mt-4 flex gap-3">
                {[FaFacebookF, FaInstagram, FaYoutube, FaXTwitter].map((Icon, i) => (
                  <a key={i} href="#" className="h-10 w-10 rounded-full bg-muted hover:bg-gradient-primary hover:text-primary-foreground flex items-center justify-center transition">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
