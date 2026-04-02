import { Phone } from "lucide-react";

const EmergencyButton = () => (
  <a
    href="tel:+441234567890"
    className="fixed bottom-6 right-6 z-50 lg:hidden bg-accent text-accent-foreground rounded-full w-14 h-14 flex items-center justify-center shadow-2xl animate-pulse-urgent"
    aria-label="Call emergency line"
  >
    <Phone className="w-6 h-6" />
  </a>
);

export default EmergencyButton;
