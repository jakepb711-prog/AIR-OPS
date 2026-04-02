import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyButton from "@/components/EmergencyButton";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1 pt-[calc(2.75rem+4rem)]">
      {children}
    </main>
    <Footer />
    <EmergencyButton />
  </div>
);

export default Layout;
