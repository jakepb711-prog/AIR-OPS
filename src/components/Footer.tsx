import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-navy text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
           <img src={logoImg} alt="RapidResQ Air Repatriation" className="h-12 w-auto" />
          </div>
          <p className="text-primary-foreground/60 text-sm leading-relaxed">
            UK-based same-day medical air repatriation. When others take days, we deploy within hours.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/80">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Air Ambulance</Link></li>
            <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Medical Escort</Link></li>
            <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Stretcher Transfers</Link></li>
            <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Critical Care</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/80">Company</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/60">
            <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
            <li><Link to="/how-we-deploy" className="hover:text-primary-foreground transition-colors">How We Deploy</Link></li>
            <li><Link to="/emergency" className="hover:text-primary-foreground transition-colors">Emergency Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/80">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/60">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent" />
              <a href="tel:+441234567890" className="hover:text-primary-foreground transition-colors">+44 (0) 123 456 7890</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent" />
              <a href="mailto:ops@rapidresq.co.uk" className="hover:text-primary-foreground transition-colors">ops@rapidresq.co.uk</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-accent mt-0.5" />
              <span>Operations Centre, London, UK</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/40">
        <p>© {new Date().getFullYear()} RapidResQ Air Repatriation Ltd. All rights reserved.</p>
        <div className="flex gap-4">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>GDPR Compliance</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
