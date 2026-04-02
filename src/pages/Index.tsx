import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Phone, Clock, Shield, Plane, Heart, ArrowRight, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-aircraft.jpg";
import medicalImage from "@/assets/medical-interior.jpg";

const trustBadges = [
  { icon: Clock, label: "24/7 Response" },
  { icon: Heart, label: "Clinical Team Led" },
  { icon: Shield, label: "Fully Insured" },
  { icon: Plane, label: "Rapid Deployment" },
];

const testimonials = [
  {
    quote: "RapidResQ had my father airborne within 6 hours of our first call. The other companies we contacted were quoting 2-3 days. I cannot thank them enough.",
    author: "Sarah M.",
    role: "Family Member",
    rating: 5,
  },
  {
    quote: "As an insurer, response time is everything. RapidResQ consistently delivers same-day mobilisation where others fall short. They are our first-call provider.",
    author: "James P.",
    role: "Insurance Case Manager",
    rating: 5,
  },
  {
    quote: "Professional, fast, and clinically excellent. From the initial assessment to landing in the UK, the entire process was seamless and incredibly reassuring.",
    author: "Dr. Helen T.",
    role: "Referring Physician",
    rating: 5,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Air ambulance aircraft ready for deployment" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient opacity-80" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-accent/30">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-urgent" />
              Same-Day Deployment Available
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-primary-foreground leading-[1.1] mb-6">
              Same-Day Medical<br />
              <span className="text-red-accent">Air Repatriation.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl mb-10 leading-relaxed">
              When others take days, we deploy within hours. UK-based rapid response for critical medical transfers worldwide.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link to="/emergency">
                <Button variant="hero" size="lg" className="text-base gap-2">
                  Request Immediate Deployment
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="tel:+441234567890">
                <Button variant="heroOutline" size="lg" className="text-base gap-2">
                  <Phone className="w-5 h-5" />
                  Speak to a 24/7 Coordinator
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-navy-dark py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center justify-center gap-3 py-3">
                <badge.icon className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/90 text-sm font-semibold">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rapid Deployment Model */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center max-w-2xl mx-auto mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl lg:text-4xl font-heading text-foreground mb-4">
              Our <span className="text-red-accent">Rapid Deployment</span> Model
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg">
              While the industry standard is 1–3 days, our streamlined operations enable same-day mobilisation for urgent cases.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6">
              {[
                { title: "Instant Clinical Assessment", desc: "Our critical care team reviews patient status within 30 minutes of initial contact." },
                { title: "Pre-Positioned Aircraft Network", desc: "Access to a fleet of dedicated and charter aircraft across Europe, ready at short notice." },
                { title: "Fast-Track Regulatory Clearance", desc: "Established overflight and landing permissions reduce bureaucratic delays significantly." },
                { title: "Integrated Medical Logistics", desc: "Equipment, medication, and crew are co-located — no waiting for third-party coordination." },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img src={medicalImage} alt="Medical interior of air ambulance" className="rounded-xl shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Speed Comparison */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center max-w-3xl mx-auto">
            <motion.h2 variants={fadeUp} className="text-3xl lg:text-4xl font-heading text-primary-foreground mb-4">
              Why Speed Matters
            </motion.h2>
            <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg mb-12">
              In critical medical repatriation, every hour counts. Delays can mean deterioration, complications, or worse.
            </motion.p>

            <motion.div variants={fadeUp} className="grid md:grid-cols-2 gap-6">
              <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-8 text-left">
                <p className="text-primary-foreground/50 text-sm font-medium uppercase tracking-wider mb-2">Typical Industry</p>
                <p className="text-3xl font-heading font-bold text-primary-foreground/60">1–3 Days</p>
                <p className="text-primary-foreground/40 text-sm mt-2">Standard mobilisation timeframe</p>
              </div>
              <div className="bg-accent/10 border-2 border-accent rounded-xl p-8 text-left relative overflow-hidden">
                <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-2 py-0.5 rounded">RAPIDRESQ</div>
                <p className="text-accent text-sm font-medium uppercase tracking-wider mb-2">Our Standard</p>
                <p className="text-3xl font-heading font-bold text-primary-foreground">Same Day</p>
                <p className="text-primary-foreground/60 text-sm mt-2">Deployment within hours</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl lg:text-4xl font-heading text-foreground text-center mb-4">
              Trusted in <span className="text-red-accent">Critical Moments</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-center text-lg mb-14 max-w-xl mx-auto">
              Families, insurers, and clinicians trust RapidResQ when time is the priority.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} className="glass-card rounded-xl p-8">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.author}</p>
                  <p className="text-muted-foreground text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 urgency-bar">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Time Critical? We're Ready Now.
          </h2>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-xl mx-auto">
            Our 24/7 coordination team can have a clinical assessment underway within 30 minutes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+441234567890">
              <Button variant="heroOutline" size="lg" className="text-base gap-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10">
                <Phone className="w-5 h-5" />
                +44 (0) 123 456 7890
              </Button>
            </a>
            <Link to="/emergency">
              <Button size="lg" className="text-base bg-primary-foreground text-foreground hover:bg-primary-foreground/90 font-semibold">
                Request Rapid Deployment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
