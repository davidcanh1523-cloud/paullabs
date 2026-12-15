'use client';

import { useApp } from '../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  Gift,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  UploadCloud,
  Layout,
  Cpu,
  ShoppingBag,
  Brain,
  Wrench,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';

export default function PricingTeaser() {
  const { language, formatPrice } = useApp();

  const packages = [
    {
      id: 'landing',
      icon: Layout,
      name: language === 'vi' ? 'Landing Page' : 'Landing Page',
      price: 1900000,
      days: language === 'vi' ? '2 - 4 ngày' : '2 - 4 days',
      desc: language === 'vi' ? 'Thiết kế độc quyền, chuẩn SEO, tối ưu chuyển đổi' : 'Bespoke design, SEO & conversion ready',
    },
    {
      id: 'webapp',
      icon: Cpu,
      name: language === 'vi' ? 'Web App & SaaS' : 'Web App & SaaS',
      price: 4500000,
      days: language === 'vi' ? '5 - 7 ngày' : '5 - 7 days',
      desc: language === 'vi' ? 'Dashboard quản trị, phân quyền RBAC' : 'Admin portal & RBAC security',
    },
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      name: language === 'vi' ? 'E-Commerce' : 'E-Commerce',
      price: 3900000,
      days: language === 'vi' ? '4 - 6 ngày' : '4 - 6 days',
      desc: language === 'vi' ? 'Cổng thanh toán online, giỏ hàng & quản lý đơn' : 'Online payments, smart cart & inventory',
    },
    {
      id: 'commercial',
      icon: Brain,
      name: language === 'vi' ? 'Thương Mại & AI' : 'Commercial & AI',
      price: 5900000,
      days: language === 'vi' ? '7 - 14 ngày' : '7 - 14 days',
      desc: language === 'vi' ? 'Document Intelligence, Multi-tenant' : 'Document Intelligence & RAG',
    },
    {
      id: 'tool',
      icon: Wrench,
      name: language === 'vi' ? 'Tool Tiện Ích' : 'Custom Tools',
      price: 1800000,
      days: language === 'vi' ? '1 - 3 ngày' : '1 - 3 days',
      desc: language === 'vi' ? 'Quét data, OCR hóa đơn, video AI' : 'Scrapers, invoice OCR & video',
    },
    {
      id: 'automation',
      icon: Workflow,
      name: language === 'vi' ? 'Tự Động Hóa n8n' : 'n8n Automation',
      price: 2500000,
      days: language === 'vi' ? '2 - 4 ngày' : '2 - 4 days',
      desc: language === 'vi' ? 'Hứng lead 3s, AI Agent trực 24/7' : '3s lead routing & 24/7 AI agent',
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="section-shell">
        <div className="relative rounded-3xl border border-sky-500/20 bg-gradient-to-b from-sky-500/5 via-transparent to-transparent dark:from-sky-500/10 p-8 sm:p-12 md:p-16 shadow-xl">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-50 dark:bg-sky-500/10 px-4 py-1 text-xs font-bold text-sky-600 dark:text-sky-300 uppercase tracking-wider mb-4">
              <Sparkles className="h-3.5 w-3.5 text-sky-500" />
              <span>{language === 'vi' ? 'BÁO GIÁ 6 HẠNG MỤC RIÊNG BIỆT' : '6 DEDICATED PRICING CATEGORIES'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {language === 'vi' ? (
                <>
                  Minh bạch chi phí —{' '}
                  <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Rẻ hơn 40% thị trường
                  </span>
                </>
              ) : (
                <>
                  Transparent Pricing —{' '}
                  <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    40% Lower Than Agencies
                  </span>
                </>
              )}
            </h2>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'vi'
                ? 'Không gạch giá ảo, không phát sinh chi phí ẩn. Tất cả các gói đều tặng kèm Tên miền quốc tế .com + Cloud Server 1 năm và Bảo hành bao trọn gói 12 tháng.'
                : 'No artificial markups, zero hidden fees. Every package includes a free .com domain, 1-year dedicated cloud server, and a 12-month comprehensive warranty.'}
            </p>
          </div>

          {/* 6 Quick Category Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 mb-10">
            {packages.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <Link
                  key={pkg.id}
                  href={`/pricing?service=${encodeURIComponent(pkg.name)}`}
                  className="card-surface group flex flex-col justify-between rounded-2xl p-4 sm:p-5 transition-all duration-300 border hover:border-sky-500 hover:-translate-y-1 shadow-sm"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 dark:bg-white/5 mb-3 group-hover:scale-110 transition">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition line-clamp-1">
                      {pkg.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {pkg.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5">
                    <span className="text-[10px] text-slate-400 block font-medium">
                      {language === 'vi' ? 'Giá từ:' : 'From:'}
                    </span>
                    <span className="font-mono text-sm sm:text-base font-extrabold text-sky-600 dark:text-sky-400">
                      {formatPrice(pkg.price)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Free gifts & 10% deposit highlight pill */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 pb-10 border-b border-slate-200 dark:border-white/10 mb-8">
            <span className="flex items-center gap-1.5 font-bold text-sky-600 dark:text-sky-400">
              <ShieldCheck className="h-4 w-4" />
              <span>{language === 'vi' ? 'Chỉ cọc 10% khởi động' : 'Only 10% Deposit Upfront'}</span>
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-white/20">•</span>
            <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
              <Gift className="h-4 w-4" />
              <span>{language === 'vi' ? 'Tặng Tên miền .com + Server 1 Năm' : 'Free .com Domain + Server 1Y'}</span>
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-white/20">•</span>
            <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>{language === 'vi' ? 'Bảo hành bao trọn 12 tháng' : '12-Month Full Warranty'}</span>
            </span>
            <span className="hidden sm:inline text-slate-300 dark:text-white/20">•</span>
            <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>{language === 'vi' ? 'Bàn giao 100% Full Source Code' : '100% Code Handover'}</span>
            </span>
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-sky-500/25 hover:bg-sky-400 transition active:scale-95"
            >
              <span>{language === 'vi' ? 'Xem Bảng Báo Giá Chi Tiết 6 Gói →' : 'View Full Itemized Pricing →'}</span>
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/50 bg-sky-50/80 dark:bg-sky-500/10 px-6 py-4 text-sm font-bold text-sky-600 dark:text-sky-300 hover:border-sky-500 transition shadow-sm"
            >
              <UploadCloud className="h-4 w-4 text-sky-500" />
              <span>{language === 'vi' ? 'Bạn có mẫu sẵn? Gửi mẫu & Upload file →' : 'Have a Sample? Upload & Consult →'}</span>
            </Link>

            <a
              href="https://zalo.me/0945553908"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-[#121923] px-5 py-4 text-sm font-semibold text-slate-800 dark:text-white hover:border-sky-500 transition shadow-sm"
            >
              <Phone className="h-4 w-4 text-sky-500" />
              <span>0945 553 908</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
