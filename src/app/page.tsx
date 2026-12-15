'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TickerMarquee from '../components/TickerMarquee';
import DemoShowcase from '../components/DemoShowcase';
import ServicesSection from '../components/ServicesSection';
import AutomationSection from '../components/AutomationSection';
import AboutSection from '../components/AboutSection';
import PricingTeaser from '../components/PricingTeaser';
import WorkflowSection from '../components/WorkflowSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] selection:bg-sky-500 selection:text-white transition-colors duration-200">
      <Navbar />

      <Hero />

      {/* Infinite Horizontal Running Marquee */}
      <TickerMarquee />

      <DemoShowcase />

      <ServicesSection isTeaser={true} />

      <AutomationSection isTeaser={true} onOpenQuote={() => (window.location.href = '/quote')} />

      <AboutSection isTeaser={true} />

      <PricingTeaser />

      <WorkflowSection />

      <TestimonialsSection />

      <FaqSection />

      <Footer />

      <FloatingActions onOpenQuote={() => (window.location.href = '/quote')} />
    </main>
  );
}
