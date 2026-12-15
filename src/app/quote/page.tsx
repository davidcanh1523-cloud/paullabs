'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import ContactForm from '../../components/ContactForm';
import PricingCalculator from '../../components/PricingCalculator';
import FaqSection from '../../components/FaqSection';
import TickerMarquee from '../../components/TickerMarquee';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';
import { useApp } from '../../context/AppContext';
import { UploadCloud, Calculator } from 'lucide-react';

function QuoteContent() {
  const { language } = useApp();
  const searchParams = useSearchParams();
  const packageParam = searchParams.get('package') || searchParams.get('service') || undefined;
  const tabParam = searchParams.get('tab');

  const [activeMode, setActiveMode] = useState<'sample' | 'calculator'>('sample');

  useEffect(() => {
    if (tabParam === 'calculator' || (packageParam && packageParam !== 'sample')) {
      setActiveMode('calculator');
    }
  }, [tabParam, packageParam]);

  return (
    <div className="pt-24 md:pt-32">
      {/* Mode Switcher Banner */}
      <div className="section-shell mb-4">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#121923]/80 p-1.5 shadow-lg backdrop-blur-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setActiveMode('sample')}
              className={`flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs sm:text-sm font-bold transition-all ${
                activeMode === 'sample'
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <UploadCloud className="h-4 w-4" />
              <span>
                {language === 'vi'
                  ? 'Gửi Mẫu / Link / Upload File (Khuyên dùng)'
                  : 'Submit Sample / Link / Upload File'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMode('calculator')}
              className={`flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs sm:text-sm font-bold transition-all ${
                activeMode === 'calculator'
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Calculator className="h-4 w-4" />
              <span>
                {language === 'vi'
                  ? 'Tự Chọn Gói & Tính Giá 6 Hạng Mục'
                  : 'Itemized 6-Package Calculator'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Mode Component */}
      {activeMode === 'sample' ? (
        <ContactForm initialService={packageParam} isStandalonePage={false} />
      ) : (
        <PricingCalculator initialPackage={packageParam} initialService={packageParam} />
      )}

      <TickerMarquee />
      <FaqSection />
    </div>
  );
}

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />
      <Suspense fallback={<div className="py-40 text-center font-medium">Đang tải biểu mẫu...</div>}>
        <QuoteContent />
      </Suspense>
      <Footer />
      <FloatingActions onOpenQuote={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </main>
  );
}