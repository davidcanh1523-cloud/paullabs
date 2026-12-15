'use client';

import { SERVICES_DATA } from '../data/labData';
import { useApp } from '../context/AppContext';
import { Layout, Bot, Workflow, Cpu, Zap, Check, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const ICON_MAP: Record<string, React.ElementType> = {
  Layout,
  Bot,
  Workflow,
  Cpu,
  Zap,
};

const SERVICE_TO_PACKAGE: Record<string, string> = {
  'custom-landing': 'landing',
  'webapp-saas': 'webapp',
  'ecommerce-pro': 'ecommerce',
  'ecommerce-vietqr': 'ecommerce',
  'commercial-ai': 'commercial',
  'tools-dev': 'tool',
  'utility-tools': 'tool',
  'automation-n8n': 'automation',
  'n8n-automation': 'automation',
};

const getPackageForService = (serviceId: string, index: number): string => {
  if (SERVICE_TO_PACKAGE[serviceId]) return SERVICE_TO_PACKAGE[serviceId];
  const order = ['landing', 'webapp', 'ecommerce', 'commercial', 'tool', 'automation'];
  return order[index] || 'landing';
};

interface ServicesSectionProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
  isStandalonePage?: boolean;
  isTeaser?: boolean;
}

export default function ServicesSection({
  onSelectServiceForQuote,
  isStandalonePage = false,
  isTeaser = false,
}: ServicesSectionProps) {
  const { language, formatPrice } = useApp();

  const displayedServices = isTeaser ? SERVICES_DATA.slice(0, 3) : SERVICES_DATA;

  return (
    <section
      id="services"
      className={`py-12 md:py-20 relative ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{language === 'vi' ? '— DỊCH VỤ CỐT LÕI' : '— CORE SERVICES'}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Chỉ Cọc 10% Khởi Động' : '10% Deposit Upfront'}
            </span>
          </div>

          {isStandalonePage ? (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {language === 'vi' ? (
                <>
                  Dịch vụ thiết kế web &{' '}
                  <span className="text-sky-500">tự động hóa trọn gói</span>
                </>
              ) : (
                <>
                  End-to-End Web Development &{' '}
                  <span className="text-sky-500">Automation Solutions</span>
                </>
              )}
            </h1>
          ) : (
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl leading-tight">
              {language === 'vi' ? (
                <>
                  Dịch vụ thiết kế web &{' '}
                  <span className="text-sky-500">tự động hóa trọn gói</span>
                </>
              ) : (
                <>
                  End-to-End Web Development &{' '}
                  <span className="text-sky-500">Automation Solutions</span>
                </>
              )}
            </h2>
          )}

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? 'Tất cả các dịch vụ đều được triển khai trực tiếp bởi Kỹ sư Trưởng (Đức Cảnh), cam kết chỉ cọc 10% để bắt đầu, tặng kèm Tên miền quốc tế .com + Cloud Server 1 năm và bảo hành 12 tháng trọn gói.'
              : 'Directly delivered by Lead Engineer Duc Canh. Only 10% deposit required to kick off, with free international .com domain + 1-year Cloud Server and 12-month full warranty included.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {displayedServices.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Layout;
            const isFeatured = index === 0;

            const displayTitle = language === 'vi' ? service.title : service.titleEn;
            const displayTagline = language === 'vi' ? service.tagline : service.taglineEn;
            const displayDesc = language === 'vi' ? service.description : service.descriptionEn;
            const displayDeliverables = language === 'vi' ? service.deliverables : service.deliverablesEn;
            const displayTime = language === 'vi' ? service.timeframe : service.timeframeEn;

            return (
              <div
                key={service.id}
                className={`card-surface group relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 shadow-sm border border-slate-200 dark:border-white/5 ${
                  isFeatured
                    ? 'border-sky-400/80 ring-1 ring-sky-400/30 dark:border-sky-500/40'
                    : ''
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-6 rounded-full bg-sky-500 px-3 py-0.5 text-xs font-bold text-white shadow-sm">
                    {language === 'vi' ? 'Được chọn nhiều nhất' : 'Most Popular'}
                  </span>
                )}

                <div>
                  {/* Icon & Price */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 transition group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 px-3 py-1 rounded-lg">
                      {formatPrice(service.priceVnd)}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-500 dark:text-white dark:group-hover:text-sky-400 transition">
                    {displayTitle}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {displayTagline}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {displayDesc}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="mt-6 border-t border-slate-100 dark:border-white/5 pt-5">
                    <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                      {language === 'vi' ? 'Hạng mục bàn giao:' : 'Deliverables:'}
                    </div>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {displayDeliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-sky-500 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-white/5 dark:bg-[#0d131c] dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer action */}
                <div className="mt-8 border-t border-slate-100 dark:border-white/10 pt-5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-sky-500" />
                    <span>{displayTime}</span>
                  </div>

                  <Link
                    href={`/pricing?package=${getPackageForService(service.id, index)}#calculator-details`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                  >
                    <span>{language === 'vi' ? 'Nhận báo giá gói này' : 'Get Quote for this'}</span>
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Teaser CTA on Homepage */}
        {isTeaser && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-sky-500/20 bg-sky-50/60 dark:border-white/10 dark:bg-[#121923] p-5 sm:p-6">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'vi'
                  ? 'Còn 3 nhóm dịch vụ khác: Thương Mại & AI, Tool Tiện Ích, Tự Động Hóa n8n'
                  : '3 More Core Services: Commercial & AI, Custom Tools, n8n Automation'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {language === 'vi'
                  ? 'Khám phá toàn bộ 6 nhóm dịch vụ chuyên sâu với quy trình và báo giá niêm yết minh bạch.'
                  : 'Explore all 6 service categories with detailed deliverables and fixed pricing.'}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-sky-400 transition"
            >
              <span>{language === 'vi' ? 'Xem Toàn Bộ 6 Dịch Vụ →' : 'View All 6 Services →'}</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}