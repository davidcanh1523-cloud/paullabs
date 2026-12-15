'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import ContactForm from '../../components/ContactForm';
import TickerMarquee from '../../components/TickerMarquee';
import FaqSection from '../../components/FaqSection';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';

function ContactContent() {
  const searchParams = useSearchParams();
  const service = searchParams.get('service') || undefined;

  return (
    <>
      <ContactForm initialService={service} isStandalonePage={true} />
      <TickerMarquee />
      <FaqSection />
    </>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />
      <Suspense fallback={<div className="py-40 text-center font-medium">Đang tải biểu mẫu liên hệ...</div>}>
        <ContactContent />
      </Suspense>
      <Footer />
      <FloatingActions onOpenQuote={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </main>
  );
}