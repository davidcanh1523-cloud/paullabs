'use client';

import { useApp } from '../context/AppContext';
import { Gift, Zap, ShieldCheck, Sparkles, Clock, Lock, Bot, CheckCircle } from 'lucide-react';

export default function TickerMarquee() {
  const { language } = useApp();

  const highlightsVi = [
    { icon: Gift, text: 'TẶNG TÊN MIỀN (.COM) + CLOUD SERVER 1 NĂM MIỄN PHÍ' },
    { icon: ShieldCheck, text: 'CHỈ CỌC 10% KHỞI ĐỘNG — NGHIỆM THU DEMO THỰC TẾ TRƯỚC' },
    { icon: ShieldCheck, text: 'BẢO HÀNH BAO TRỌN 12 THÁNG — HỖ TRỢ 24/7' },
    { icon: Sparkles, text: 'CHI PHÍ RẺ HƠN 40% THỊ TRƯỜNG NHỜ ỨNG DỤNG APPLIED AI' },
    { icon: Clock, text: 'BÀN GIAO NHANH 24H - 48H VỚI HƠN 25+ MẪU DỰ ÁN SẴN' },
    { icon: Lock, text: 'BẢO MẬT DOANH NGHIỆP — SỞ HỮU 100% FULL SOURCE CODE' },
    { icon: Bot, text: 'TÍCH HỢP AI AGENT & TOOL TỰ ĐỘNG HÓA VẬN HÀNH CHUYÊN SÂU' },
  ];

  const highlightsEn = [
    { icon: Gift, text: 'FREE DOMAIN (.COM) + CLOUD SERVER INCLUDED FOR 1 YEAR' },
    { icon: ShieldCheck, text: 'ONLY 10% DEPOSIT UPFRONT — TEST DRIVE LIVE DEMO FIRST' },
    { icon: ShieldCheck, text: '12-MONTH FULL COMPREHENSIVE WARRANTY — 24/7 TECH SUPPORT' },
    { icon: Sparkles, text: '40% LOWER COST THAN AGENCIES POWERED BY APPLIED AI' },
    { icon: Clock, text: 'RAPID 24H - 48H DEPLOYMENT FOR 25+ PRE-BUILT DEMOS' },
    { icon: Lock, text: 'ENTERPRISE SECURITY — 100% PERMANENT SOURCE CODE OWNERSHIP' },
    { icon: Bot, text: 'INTEGRATED AI AGENTS & CUSTOM WORKFLOW AUTOMATION TOOLS' },
  ];

  const partners = [
    'Warehouse Master',
    'SocialV Community',
    'MedTender AI',
    'PrivacyOps AI',
    'ContractGuard AI',
    'ClinicFlow AI',
    'GovPermit AI',
    'PetShop Premier',
    'AutoGarage Pro',
    'ZUNTIE Studio',
    'TechStore Pro',
    'SmileCare Dental',
    'NailMaster Global',
    'Aura Cruises',
    'Eagle Point',
    'VietQR Webhook',
    'n8n Automation',
  ];

  const items = language === 'vi' ? highlightsVi : highlightsEn;
  // Duplicate for seamless infinite loop
  const marqueeItems = [...items, ...items];
  const partnerItems = [...partners, ...partners];

  return (
    <div className="relative overflow-hidden border-y border-slate-200 bg-slate-100/70 py-3.5 dark:border-white/10 dark:bg-[#0c131d]/90 backdrop-blur-md">
      {/* Ambient gradient fade on edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-100 to-transparent dark:from-[#0a0f16]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-100 to-transparent dark:from-[#0a0f16]" />

      {/* Row 1: Key Customer Benefits & Guarantees */}
      <div className="animate-marquee gap-8 items-center py-1">
        {marqueeItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-sm font-bold tracking-wide text-slate-800 dark:text-slate-200 shrink-0"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span>{item.text}</span>
              <span className="text-slate-300 dark:text-slate-700 ml-4">•</span>
            </div>
          );
        })}
      </div>

      {/* Row 2: Partners & Tech Integrations */}
      <div className="animate-marquee-reverse gap-8 items-center pt-2.5 border-t border-slate-200/60 dark:border-white/5 mt-2">
        {partnerItems.map((partner, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 uppercase tracking-wider"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            <span>{partner}</span>
            <span className="text-slate-300 dark:text-slate-700 ml-4">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
