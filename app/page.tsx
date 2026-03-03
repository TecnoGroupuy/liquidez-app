import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import HowItWorks from "./sections/HowItWorks";
import FeaturedDeals from "./sections/FeaturedDeals";
import Calculator from "./sections/Calculator";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";
import RoleSwitcher from "./components/RoleSwitcher";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-900">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <FeaturedDeals />
      <Calculator />
      <Testimonials />
      <CTA />
      <Footer />
      <RoleSwitcher />
    </main>
  );
}
