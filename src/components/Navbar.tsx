import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "How We Deploy", to: "/how-we-deploy" },
  { label: "About Us", to: "/about" },
  { label: "Emergency Contact", to: "/emergency" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Urgency bar */}
      <div className="urgency-bar text-primary-foreground text-center text-xs sm:text-sm font-semibold py-3 px-4 tracking-wide">
        24/7 Rapid Response Team – Aircraft &amp; Medical Crew Ready
      </div>

      <nav className="bg-navy/95 backdrop-blur-md border-b border-navy-light/30">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="RapidResQ Air Repatriation" className="h-10 w-auto" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "text-accent-foreground"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+441234567890">
              <Button variant="hero" size="sm" className="gap-2">
                <Phone className="w-4 h-4" />
                Emergency Line
              </Button>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-primary-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-navy border-t border-navy-light/30 py-4 px-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`block text-sm font-medium py-2 ${
                  location.pathname === link.to
                    ? "text-accent-foreground"
                    : "text-primary-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href="tel:+441234567890" className="block pt-2">
              <Button variant="hero" size="sm" className="w-full gap-2">
                <Phone className="w-4 h-4" />
                Emergency Line
              </Button>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
