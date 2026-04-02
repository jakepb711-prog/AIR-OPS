import { motion } from "framer-motion";
import { Clock, Plane, FileCheck, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.2 } } };

const steps = [
  {
    icon: Clock,
    step: "Step 1",
    title: "Immediate Clinical Review",
    time: "Within 30 Minutes",
    desc: "The moment you contact us, our clinical coordination team initiates a medical assessment. We gather clinical data, review hospital reports, and determine the patient's fitness to fly — all within 30 minutes.",
    details: ["Patient status evaluation", "Fitness-to-fly assessment", "Care plan development", "Family & insurer briefing"],
  },
  {
    icon: Plane,
    step: "Step 2",
    title: "Aircraft Sourcing & Crew Activation",
    time: "Within 1–2 Hours",
    desc: "While the clinical review is underway, our operations team is already sourcing the most appropriate aircraft and activating the medical crew. Our pre-positioned network means less waiting.",
    details: ["Aircraft type matched to patient needs", "Medical crew mobilised", "Equipment & medication prepared", "Ground ambulance coordinated"],
  },
  {
    icon: FileCheck,
    step: "Step 3",
    title: "Regulatory & Clearance Fast-Track",
    time: "Concurrent Process",
    desc: "We don't wait for steps to complete sequentially. Overflight permits, landing permissions, and diplomatic clearances are processed in parallel through our established channels.",
    details: ["Overflight permits filed", "Landing slots secured", "Customs & immigration pre-cleared", "Hospital admission confirmed"],
  },
  {
    icon: ArrowRight,
    step: "Step 4",
    title: "Same-Day Departure",
    time: "Where Operationally Possible",
    desc: "With clinical, operational, and regulatory streams running simultaneously, we achieve same-day departure for the majority of urgent cases. The patient is in the air when others are still planning.",
    details: ["Bed-to-aircraft transfer", "Continuous clinical monitoring", "Real-time family updates", "UK hospital handover"],
  },
];

const HowWeDeploy = () => (
  <Layout>
    <section className="hero-gradient py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
          <motion.h1 variants={fadeUp} className="text-4xl lg:text-5xl font-heading text-primary-foreground mb-4">
            How We Deploy <span className="text-red-accent">So Fast</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg leading-relaxed">
            Our same-day capability isn't luck — it's a system. Every process runs in parallel, not sequence.
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-12">
            {steps.map((s, i) => (
              <motion.div key={i} variants={fadeUp} className="relative md:pl-20">
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-0 top-0 w-12 lg:w-16 h-12 lg:h-16 rounded-full bg-accent/10 border-2 border-accent items-center justify-center z-10 bg-background">
                  <s.icon className="w-5 h-5 lg:w-6 lg:h-6 text-accent" />
                </div>

                <div className="glass-card rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-accent font-heading font-bold text-sm uppercase tracking-wider">{s.step}</span>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">{s.time}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mt-16">
          <Link to="/emergency">
            <Button variant="hero" size="lg" className="text-base gap-2">
              Request Immediate Deployment <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default HowWeDeploy;
