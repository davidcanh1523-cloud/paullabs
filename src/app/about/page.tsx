'use client';

import Navbar from '../../components/Navbar';
import AboutSection from '../../components/AboutSection';
import WorkflowSection from '../../components/WorkflowSection';
import TestimonialsSection from '../../components/TestimonialsSection';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />
      <AboutSection isStandalonePage={true} />
      <WorkflowSection />
      <TestimonialsSection />
      <Footer />
      <FloatingActions onOpenQuote={() => (window.location.href = '/quote')} />
    </main>
  );
}