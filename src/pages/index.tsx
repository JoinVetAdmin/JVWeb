import { useEffect } from "react";
import LandingPageHero from "../components/homepage/LandingPageHero";
import ServicesSection from "../components/homepage/ServicesSection";
import AboutSection from "../components/homepage/AboutSection";
import StatsSection from "../components/homepage/StatsSection";
import TeamSection from "../components/homepage/TeamSection";
import TestimonialsSection from "../components/homepage/TestimonialsSection";
import PricingSection from "../components/homepage/PricingSection";
import ContactSection from "../components/homepage/ContactSection";
import FooterSection from "../components/homepage/FooterSection";

export default function Home() {
  useEffect(() => {
    // Add smooth scrolling for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const href = target.getAttribute('href');
      if (target.tagName === 'A' && href?.startsWith('#')) {
        e.preventDefault();
        const id = href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-200 to-indigo-200 opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-indigo-200 to-purple-200 opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10">
        <LandingPageHero />
        <ServicesSection />
        <AboutSection />
        <StatsSection />
        <TeamSection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
        <FooterSection />
      </div>
    </div>
  );
}
