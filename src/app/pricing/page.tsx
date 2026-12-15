'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import PricingCalculator from '../../components/PricingCalculator';
import FaqSection from '../../components/FaqSection';
import TickerMarquee from '../../components/TickerMarquee';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';

function PricingContent() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get('package') || searchParams.get('service') || undefined;

  return (
    <>
      <PricingCalculator initialPackage={packageParam} isStandalonePage={true} />
      <TickerMarquee />
      <FaqSection />
    </>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />
      <Suspense fallback={<div className="py-40 text-center font-medium">Đang tải bảng giá 6 hạng mục...</div>}>
        <PricingContent />
      </Suspense>
      <Footer />
      <FloatingActions onOpenQuote={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </main>
  );
}