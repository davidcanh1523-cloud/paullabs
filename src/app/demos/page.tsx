'use client';

import Navbar from '../../components/Navbar';
import TickerMarquee from '../../components/TickerMarquee';
import DemoShowcase from '../../components/DemoShowcase';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';

export default function DemosPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />
      <DemoShowcase isStandalonePage={true} />
      <TickerMarquee />
      <Footer />
      <FloatingActions onOpenQuote={() => (window.location.href = '/quote')} />
    </main>
  );
}
