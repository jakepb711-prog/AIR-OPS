import { motion } from "framer-motion";
import { Plane, Users, BedDouble, HeartPulse, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const services = [
  {
    icon: Plane,
    title: "Dedicated Air Ambulance",
    subtitle: "Priority Deployment",
    desc: "Fully equipped air ambulance with advanced life support. Same-day deployment for critical patients requiring intensive monitoring and intervention throughout the flight.",
    features: ["ICU-level equipment onboard", "Critical care team included", "Same-day departure capability", "Worldwide coverage"],
  },
  {
    icon: Users,
    title: "Commercial Medical Escort",
    subtitle: "Fast Turnaround",
    desc: "A qualified medical professional accompanies your patient on a scheduled commercial flight. Ideal for stable patients requiring clinical oversight during travel.",
    features: ["Rapid nurse/doctor assignment", "Business or first-class seating", "Ground ambulance coordination", "24-hour turnaround"],
  },
  {
    icon: BedDouble,
    title: "Stretcher Transfers",
    subtitle: "Commercial Aircraft",
    desc: "Stretcher installation on commercial aircraft for patients who cannot sit. We handle airline liaison, medical clearance, and in-flight clinical support.",
    features: ["Airline liaison handled", "Medical clearance fast-tracked", "Oxygen & monitoring provided", "Door-to-door logistics"],
  },
  {
    icon: HeartPulse,
    title: "Critical Care Transfers",
    subtitle: "ICU-to-ICU",
    desc: "Specialist transfers for ventilated, post-surgical, or high-acuity patients. Led by experienced critical care consultants with portable ICU capability.",
    features: ["Ventilator & ECMO capable", "Consultant-led team", "Continuous monitoring", "Neonatal & paediatric cases"],
  },
  {
    icon: Globe,
    title: "Bed-to-Bed International Repatriation",
    subtitle: "Complete Coordination",
    desc: "End-to-end management from the overseas hospital bed to a UK hospital bed. We coordinate every ground ambulance, flight, and clinical handover.",
    features: ["Full logistics management", "Hospital-to-hospital handover", "Family liaison throughout", "Insurance case management"],
  },
];

const Services = () => (
  <Layout>
    {/* Hero */}
    <section className="hero-gradient py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
          <motion.h1 variants={fadeUp} className="text-4xl lg:text-5xl font-heading text-primary-foreground mb-4">
            Our <span className="text-red-accent">Services</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg leading-relaxed">
            Every service we offer is built around one principle: eliminate unnecessary delays. Speed and safety are not competing priorities — they are both non-negotiable.
          </motion.p>
        </motion.div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 space-y-12">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={`glass-card rounded-xl p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-8 items-start ${i % 2 === 0 ? "" : ""}`}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-xl text-foreground">{s.title}</h2>
                  <p className="text-accent text-sm font-semibold">{s.subtitle}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/emergency" className="self-center">
              <Button variant="hero" className="gap-2 whitespace-nowrap">
                Request This Service <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  </Layout>
);

export default Services;
