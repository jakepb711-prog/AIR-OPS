import { motion } from "framer-motion";
import { Phone, Clock, Shield, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const EmergencyContact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Request Received",
        description: "Our coordination team will contact you within 30 minutes.",
      });
      setSubmitting(false);
    }, 1500);
  };

  return (
    <Layout>
      <section className="hero-gradient py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-accent/30">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-urgent" />
              24/7 Emergency Response
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl lg:text-5xl font-heading text-primary-foreground mb-4">
              Time Critical?<br />
              <span className="text-red-accent">We're Ready Now.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-primary-foreground/70 text-lg leading-relaxed">
              Call our emergency line for immediate assistance, or complete the rapid request form below. We respond within 30 minutes.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
              <motion.div variants={fadeUp}>
                <h2 className="font-heading font-bold text-2xl text-foreground mb-6">Immediate Assistance</h2>

                <a href="tel:+441234567890" className="block bg-navy rounded-xl p-8 mb-6 group hover:bg-navy-light transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-7 h-7 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-primary-foreground/60 text-sm mb-1">24/7 Emergency Line</p>
                      <p className="text-primary-foreground font-heading font-bold text-2xl">+44 (0) 123 456 7890</p>
                    </div>
                  </div>
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
                <div className="glass-card rounded-xl p-6">
                  <Clock className="w-6 h-6 text-accent mb-3" />
                  <h3 className="font-heading font-semibold text-foreground mb-1">30-Minute Response</h3>
                  <p className="text-muted-foreground text-sm">Clinical assessment initiated within 30 minutes of your call.</p>
                </div>
                <div className="glass-card rounded-xl p-6">
                  <Shield className="w-6 h-6 text-accent mb-3" />
                  <h3 className="font-heading font-semibold text-foreground mb-1">GDPR Compliant</h3>
                  <p className="text-muted-foreground text-sm">All patient data is handled securely under UK GDPR regulations.</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="glass-card rounded-xl p-8">
                <h2 className="font-heading font-bold text-xl text-foreground mb-6">Rapid Request Form</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Full Name *</label>
                      <Input required placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Phone Number *</label>
                      <Input required type="tel" placeholder="+44..." />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Email Address *</label>
                    <Input required type="email" placeholder="you@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Your Role</label>
                    <Input placeholder="e.g. Family Member, Insurer, Clinician" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Patient Location *</label>
                    <Input required placeholder="Country and city/hospital" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Urgency & Details *</label>
                    <Textarea required rows={4} placeholder="Please describe the patient's condition and urgency of the transfer..." />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    By submitting this form, you consent to RapidResQ processing your data in accordance with our Privacy Policy and UK GDPR regulations.
                  </p>

                  <Button variant="hero" size="lg" type="submit" className="w-full gap-2" disabled={submitting}>
                    <Send className="w-5 h-5" />
                    {submitting ? "Submitting..." : "Submit Rapid Request"}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EmergencyContact;
