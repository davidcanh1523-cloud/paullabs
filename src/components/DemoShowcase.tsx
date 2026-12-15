'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { DEMO_PROJECTS } from '../data/labData';
import { DemoProject, ProjectCategory } from '../types';
import { useApp } from '../context/AppContext';
import { Gift, ChevronDown, ArrowRight } from 'lucide-react';
import DemoModal from './DemoModal';

interface DemoShowcaseProps {
  isStandalonePage?: boolean;
}

export default function DemoShowcase({ isStandalonePage = false }: DemoShowcaseProps) {
  const { language, formatPrice, t } = useApp();

  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<DemoProject | null>(null);

  // Industry options
  const industries = [
    { id: 'all', vi: 'Tất cả ngành', en: 'All Industries' },
    { id: 'Du thuyền', vi: 'Du thuyền & Nghỉ dưỡng', en: 'Cruises & Luxury Hospitality' },
    { id: 'Bất động sản', vi: 'Bất động sản', en: 'Real Estate' },
    { id: 'Kho vận', vi: 'Kho vận & Logistics', en: 'Warehousing & Logistics' },
    { id: 'Bán lẻ', vi: 'Bán lẻ & E-Commerce', en: 'Retail & E-Commerce' },
    { id: 'Làm đẹp', vi: 'Làm đẹp, Salon & Spa', en: 'Beauty, Salon & Spa' },
    { id: 'Y tế', vi: 'Y tế & Phòng khám', en: 'Healthcare & Clinics' },
    { id: 'F&B', vi: 'F&B & Nhà hàng', en: 'F&B & Dining' },
    { id: 'Ô tô', vi: 'Dịch vụ Ô tô & Gara', en: 'Automotive & Garage' },
    { id: 'Truyền thông', vi: 'Truyền thông & Nội dung số', en: 'Media & Digital Content' },
    { id: 'Sự kiện', vi: 'Sự kiện & Giải trí', en: 'Events & Entertainment' },
    { id: 'Cộng tác', vi: 'Cộng tác & Năng suất', en: 'Collaboration & Productivity' },
    { id: 'In ấn', vi: 'In ấn & Thương hiệu', en: 'Printing & Packaging' },
    { id: 'Tài chính', vi: 'Tài chính & Kế toán', en: 'Finance & Accounting' },
    { id: 'Bảo mật', vi: 'Bảo mật & Pháp chế', en: 'Security & Legal' },
    { id: 'Công cụ', vi: 'Công cụ & Tool tiện ích', en: 'Tools & Utilities' },
    { id: 'Tự động hóa', vi: 'Tự động hóa n8n', en: 'n8n Automation' },
  ];

  // Category counts
  const counts = useMemo(() => {
    return {
      all: DEMO_PROJECTS.length,
      landing: DEMO_PROJECTS.filter((p) => p.category === 'landing').length,
      webapp: DEMO_PROJECTS.filter((p) => p.category === 'webapp').length,
      ecommerce: DEMO_PROJECTS.filter((p) => p.category === 'ecommerce').length,
      commercial: DEMO_PROJECTS.filter((p) => p.category === 'commercial').length,
      tool: DEMO_PROJECTS.filter((p) => p.category === 'tool').length,
      automation: DEMO_PROJECTS.filter((p) => p.category === 'automation').length,
    };
  }, []);

  const categoryTabs: { id: ProjectCategory | 'all'; label: string; count: number }[] = [
    { id: 'all', label: language === 'vi' ? 'Tất cả' : 'All', count: counts.all },
    { id: 'landing', label: 'Landing Page', count: counts.landing },
    { id: 'webapp', label: 'Web App & SaaS', count: counts.webapp },
    { id: 'ecommerce', label: 'E-Commerce', count: counts.ecommerce },
    {
      id: 'commercial',
      label: language === 'vi' ? 'Thương Mại & AI' : 'Commercial & AI',
      count: counts.commercial,
    },
    {
      id: 'tool',
      label: language === 'vi' ? 'Tool Tiện Ích' : 'Custom Tools',
      count: counts.tool,
    },
    {
      id: 'automation',
      label: language === 'vi' ? 'Tự Động Hóa n8n' : 'n8n Automation',
      count: counts.automation,
    },
  ];

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return DEMO_PROJECTS.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchIndustry =
        selectedIndustry === 'all' || p.industry.toLowerCase().includes(selectedIndustry.toLowerCase());
      return matchCategory && matchIndustry;
    });
  }, [activeCategory, selectedIndustry]);

  const displayedProjects = useMemo(() => {
    if (isStandalonePage) return filteredProjects;
    return filteredProjects.slice(0, 6);
  }, [isStandalonePage, filteredProjects]);

  return (
    <section className={`py-12 md:py-20 ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}>
      <div className="section-shell">
        {/* Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{t('demos.eyebrow')}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Tặng Domain + Server 1 Năm' : 'Free Domain + Server Included'}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {language === 'vi'
              ? 'Demo dựng sẵn — chỉnh theo brand là chạy'
              : 'Pre-built Demos — Tailored to your Brand'}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? `${DEMO_PROJECTS.length} mẫu dự án & giải pháp số có giá trị thương mại — từ landing page, e-commerce đến web app bảo mật cao và các tool tự động hóa doanh nghiệp.`
              : `${DEMO_PROJECTS.length} commercial-grade demo systems — from landing pages to custom e-commerce, high-security SaaS portals, and automation tools.`}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categoryTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition duration-200 ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#121923] dark:text-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[11px] font-mono ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Industry dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {t('demos.industry')}
            </span>

            <div className="relative">
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2 pr-9 text-xs sm:text-sm font-semibold text-slate-800 shadow-sm focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#121923] dark:text-slate-200 cursor-pointer"
              >
                {industries.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {language === 'vi' ? ind.vi : ind.en}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>

            <span className="hidden sm:inline font-mono text-xs text-slate-500 dark:text-slate-400 pl-1">
              {filteredProjects.length} {t('demos.count_suffix')}
            </span>
          </div>
        </div>

        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => {
            const displayTitle = language === 'vi' ? project.title : project.titleEn;
            const displayIndustry = language === 'vi' ? project.industry : project.industryEn;
            const coverCaption = project.galleryCaptions?.[project.image]?.[language];

            return (
              <div
                key={project.id}
                className="card-surface group flex flex-col justify-between overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1"
              >
                {/* Image Mockup */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className={`relative h-60 w-full cursor-pointer overflow-hidden ${coverCaption ? 'bg-linear-to-b from-slate-800 to-slate-950' : 'bg-slate-900'}`}
                >
                  <Image
                    src={project.image}
                    alt={coverCaption ?? displayTitle}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={coverCaption
                      ? 'object-contain px-3 pt-10 pb-9 transition duration-300 group-hover:scale-[1.02]'
                      : 'object-cover object-top transition duration-500 group-hover:scale-105'}
                  />
                  {!coverCaption && <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent opacity-80" />}

                  {/* Delivery time pill */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md border border-white/10">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{language === 'vi' ? project.deliveryTime : project.deliveryTimeEn}</span>
                  </div>

                  {/* Live Demo or Github badge if present */}
                  {project.demoLink && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-sky-500/90 px-2 py-0.5 text-[10px] font-bold text-white shadow backdrop-blur-md">
                      <span>Live Demo</span>
                    </div>
                  )}

                  {/* Freebie Pill */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-emerald-600/90 px-2 py-0.5 text-[10px] font-bold text-white shadow">
                    <Gift className="h-3 w-3" />
                    <span>Tặng Domain + Server 1Y</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Tag */}
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-500 dark:text-sky-400 uppercase tracking-wider mb-2">
                      <span>{project.category.toUpperCase()}</span>
                      <span>•</span>
                      <span>{displayIndustry}</span>
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => setSelectedProject(project)}
                      className="text-lg sm:text-xl font-bold text-slate-900 transition hover:text-sky-500 dark:text-white dark:hover:text-sky-400 cursor-pointer line-clamp-2 leading-snug"
                    >
                      {displayTitle}
                    </h3>

                    {/* Subtitle */}
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {language === 'vi' ? project.subtitle : project.subtitleEn}
                    </p>
                  </div>

                  {/* Bottom Row */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
                    <div>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block">
                        {language === 'vi' ? 'Chi phí triển khai' : 'Deployment cost'}
                      </span>
                      <div className="font-mono text-base font-extrabold text-sky-600 dark:text-sky-400">
                        {project.priceVnd === undefined
                          ? (language === 'vi' ? 'Liên hệ báo giá' : 'Request a quote')
                          : formatPrice(project.priceVnd)}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="group/btn flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-800 transition hover:text-sky-500 dark:text-slate-200 dark:hover:text-sky-400"
                    >
                      <span>{t('demos.view_detail')}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Demos CTA button on homepage */}
        {!isStandalonePage && (
          <div className="mt-12 text-center">
            <Link
              href="/demos"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-sky-500 hover:shadow-sky-500/25 dark:bg-white dark:text-slate-900 dark:hover:bg-sky-400 dark:hover:text-white transition duration-200 active:scale-95"
            >
              <span>
                {language === 'vi'
                  ? `Khám phá toàn bộ ${DEMO_PROJECTS.length}+ mẫu demo, tool & giải pháp số →`
                  : `Explore all ${DEMO_PROJECTS.length}+ pre-built demos & tools →`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Modal */}
        <DemoModal
          key={selectedProject?.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
