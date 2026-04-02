import { motion } from "framer-motion";
import { MapPin, Users, Handshake, ShieldCheck, Target } from "lucide-react";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const values = [
  {
    icon: MapPin,
    title: "UK-Based Operations Centre",
    desc: "Our coordination hub operates 24/7 from the UK, providing direct oversight of every mission from initial call to patient handover.",
  },
  {
    icon: Users,
    title: "Experienced Critical Care Clinicians",
    desc: "Our medical teams are drawn from NHS intensive care, emergency medicine, and retrieval services — bringing real-world critical care expertise to every flight.",
  },
  {
    icon: Handshake,
    title: "Aviation Network Partnerships",
    desc: "Long-standing relationships with air operators across Europe and beyond give us priority access to aircraft at short notice — a key enabler of same-day deployment.",
  },
  {
    icon: ShieldCheck,
    title: "Governance & Safety-First Culture",
    desc: "Every mission is risk-assessed, clinically governed, and operationally reviewed. Speed never comes at the expense of safety — both are embedded in our process.",
  },
  {
    icon: Target,
    title: "Our Mission",
    desc: "To eliminate unnecessary delays in urgent medical repatriation. We believe that when a patient needs to come home, the system should move as fast as the clinical need demands.",
  },
];

const About = () => (
  <Layout>
    <section className="hero-gradient py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
          <motion.h1 variants={fadeUp} className="text-4xl lg:text-5xl font-heading text-primary-foreground mb-4">
            About <span className="text-red-accent">RapidResQ</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg leading-relaxed">
            We exist because the industry standard isn't good enough. When families are in crisis and patients are deteriorating, waiting days for a repatriation flight is unacceptable.
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`glass-card rounded-xl p-8 ${i === values.length - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5">
                <v.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-3">{v.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-20 bg-navy rounded-xl p-10 lg:p-14 text-center">
          <h2 className="text-2xl lg:text-3xl font-heading text-primary-foreground mb-4">
            Built for Families & Insurers in Crisis
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Whether you're a family member trying to bring a loved one home, or an insurance case manager handling an urgent claim — RapidResQ is designed to give you clarity, speed, and clinical confidence from the very first call.
          </p>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default About;
