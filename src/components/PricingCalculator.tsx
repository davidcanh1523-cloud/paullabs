'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import {
  Calculator,
  Sparkles,
  Check,
  Send,
  Gift,
  ShieldCheck,
  Clock,
  ArrowRight,
  Phone,
  Tag,
  Percent,
  Layout,
  Cpu,
  ShoppingBag,
  Brain,
  Wrench,
  Workflow,
} from 'lucide-react';

interface PricingCalculatorProps {
  initialService?: string;
  initialPackage?: string;
  isStandalonePage?: boolean;
}

function resolvePackageId(val?: string): string {
  if (!val) return 'landing';
  const v = val.toLowerCase().trim();

  // 1. Exact match first
  if (v === 'landing') return 'landing';
  if (v === 'webapp') return 'webapp';
  if (v === 'ecommerce') return 'ecommerce';
  if (v === 'commercial') return 'commercial';
  if (v === 'tool') return 'tool';
  if (v === 'automation') return 'automation';

  // 2. Keyword matching
  if (v.includes('landing') || v.includes('custom-landing')) return 'landing';
  if (v.includes('webapp') || v.includes('web app') || v.includes('saas') || v.includes('quản trị') || v.includes('portal')) return 'webapp';
  if (v.includes('ecommerce') || v.includes('e-commerce') || v.includes('cửa hàng') || v.includes('bán lẻ') || v.includes('store') || v.includes('vietqr')) return 'ecommerce';
  if (v.includes('commercial') || v.includes('thương mại') || v.includes('doanh nghiệp lớn') || v.includes('pháp chế')) return 'commercial';
  if (v.includes('tool') || v.includes('tiện ích') || v.includes('utility') || v.includes('ocr') || v.includes('scraper') || v.includes('tools-dev')) return 'tool';
  if (v.includes('automation') || v.includes('tự động') || v.includes('n8n') || v.includes('luồng') || v.includes('pipeline')) return 'automation';
  if (v.includes('ai')) return 'commercial';

  return 'landing';
}

export default function PricingCalculator({
  initialService,
  initialPackage,
  isStandalonePage = false,
}: PricingCalculatorProps) {
  const { language, formatPrice } = useApp();

  // 6 Dedicated Project Categories
  const projectTypes = [
    {
      id: 'landing',
      icon: Layout,
      name: language === 'vi' ? 'Landing Page Chuyển Đổi' : 'High-Conversion Landing Page',
      categoryBadge: 'Landing Page',
      basePrice: 1900000,
      days: language === 'vi' ? '2 - 4 ngày' : '2 - 4 days',
      desc:
        language === 'vi'
          ? 'Giao diện độc quyền chuẩn thương hiệu, tối ưu chuẩn SEO và tỷ lệ chuyển đổi khách hàng.'
          : 'Bespoke branding, engineered for Top 1 Google SEO, and maximum conversion rates.',
      deliverables: [
        language === 'vi' ? 'TẶNG Tên miền .com + Cloud Server 1 năm' : 'FREE .com Domain + Cloud Server 1Y',
        language === 'vi' ? 'Form Zalo Webhook thông báo tức thì' : 'Instant Zalo lead webhook',
        language === 'vi' ? 'Bảo hành 12 tháng bao trọn gói' : '12-Month full warranty support',
        language === 'vi' ? 'Bàn giao 100% full source code' : '100% Full source code handover',
      ],
    },
    {
      id: 'webapp',
      icon: Cpu,
      name: language === 'vi' ? 'Web App & SaaS Quản Trị' : 'Custom Web App & SaaS Portal',
      categoryBadge: 'Web App & SaaS',
      basePrice: 4500000,
      days: language === 'vi' ? '5 - 7 ngày' : '5 - 7 days',
      desc:
        language === 'vi'
          ? 'Dashboard quản trị nội bộ, phân quyền nhân viên RBAC, dữ liệu PostgreSQL an toàn.'
          : 'Internal admin dashboards, granular role-based permissions (RBAC), secure PostgreSQL schema.',
      deliverables: [
        language === 'vi' ? 'TẶNG Cloud Server VPS cấu hình cao 1 năm' : 'FREE High-Performance Cloud VPS 1Y',
        language === 'vi' ? 'Phân quyền chi tiết, audit logs bảo mật' : 'Granular RBAC & security audit logs',
        language === 'vi' ? 'Báo cáo doanh thu & xuất Excel/PDF' : 'Analytics & automated Excel/PDF exports',
        language === 'vi' ? 'Bảo hành 12 tháng bao trọn gói' : '12-Month full warranty support',
      ],
    },
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      name: language === 'vi' ? 'Website E-Commerce Chuyên Nghiệp' : 'Professional E-Commerce Store',
      categoryBadge: 'E-Commerce',
      basePrice: 3900000,
      days: language === 'vi' ? '4 - 6 ngày' : '4 - 6 days',
      desc:
        language === 'vi'
          ? 'Cổng thanh toán trực tuyến bảo mật, giỏ hàng thông minh, quản lý đơn hàng và tồn kho đa kênh.'
          : 'Secure online checkout, dynamic shopping cart, product catalog, and multi-channel order sync.',
      deliverables: [
        language === 'vi' ? 'TẶNG Tên miền .com + Cloud Server 1 năm' : 'FREE .com Domain + Cloud Server 1Y',
        language === 'vi' ? 'Tích hợp cổng thanh toán trực tuyến (0đ phí ẩn)' : 'Online checkout integration (0% hidden fee)',
        language === 'vi' ? 'Bắn đơn hàng tức thì về Zalo / Email' : 'Instant order alerts dispatched to Zalo/Email',
        language === 'vi' ? 'Bảo hành 12 tháng bao trọn gói' : '12-Month full warranty support',
      ],
    },
    {
      id: 'commercial',
      icon: Brain,
      name: language === 'vi' ? 'Thương Mại & AI Chuyên Sâu' : 'Commercial & Applied AI Solutions',
      categoryBadge: language === 'vi' ? 'Thương Mại & AI' : 'Commercial AI',
      basePrice: 5900000,
      days: language === 'vi' ? '7 - 14 ngày' : '7 - 14 days',
      desc:
        language === 'vi'
          ? 'Hệ thống bảo mật cao, Document Intelligence, RAG đọc hiểu tài liệu và phân lập dữ liệu.'
          : 'High-security portals, document intelligence AI, RAG pipeline, and tenant isolation.',
      deliverables: [
        language === 'vi' ? 'TẶNG Cloud Server VPS bảo mật cao 1 năm' : 'FREE High-Security Cloud VPS 1Y',
        language === 'vi' ? 'Pipeline AI Document Intelligence / RAG' : 'Specialized AI Document / RAG pipeline',
        language === 'vi' ? 'Phân lập dữ liệu Multi-tenant an toàn' : 'Multi-tenant architecture & compliance',
        language === 'vi' ? 'Bảo hành 12 tháng bao trọn gói' : '12-Month full warranty support',
      ],
    },
    {
      id: 'tool',
      icon: Wrench,
      name: language === 'vi' ? 'Tool Tiện Ích & Phần Mềm Tự Động' : 'Custom Automation Tool & Scraper',
      categoryBadge: language === 'vi' ? 'Tool Tiện Ích' : 'Custom Tool',
      basePrice: 1800000,
      days: language === 'vi' ? '1 - 3 ngày' : '1 - 3 days',
      desc:
        language === 'vi'
          ? 'Tool quét data Google Maps/Web, bóc tách hóa đơn VAT OCR, render video AI hàng loạt.'
          : 'Lead scraper, invoice OCR, batch video rendering tool with web UI.',
      deliverables: [
        language === 'vi' ? 'TẶNG Server chạy Tool riêng biệt 1 năm' : 'FREE Dedicated Tool Server for 1 Year',
        language === 'vi' ? 'Giao diện web trực quan, 1-click thao tác' : 'Web-based 1-click operational dashboard',
        language === 'vi' ? 'Xuất dữ liệu Excel / Google Sheets tự động' : 'Automatic Excel / Sheets export',
        language === 'vi' ? 'Bàn giao 100% full source code & bảo hành' : '100% Full source code handover',
      ],
    },
    {
      id: 'automation',
      icon: Workflow,
      name: language === 'vi' ? 'Tự Động Hóa Quy Trình n8n' : 'n8n Workflow Automation',
      categoryBadge: language === 'vi' ? 'Tự Động Hóa n8n' : 'n8n Automation',
      basePrice: 2500000,
      days: language === 'vi' ? '2 - 4 ngày' : '2 - 4 days',
      desc:
        language === 'vi'
          ? 'Cài đặt n8n self-hosted trọn đời (0đ phí hàng tháng), đồng bộ lead và báo chuông đa kênh.'
          : 'Self-hosted n8n instance ($0 monthly recurring fees), multi-channel webhook routing & alert bots.',
      deliverables: [
        language === 'vi' ? 'TẶNG Server n8n riêng trọn đời (0đ phí)' : 'FREE Dedicated n8n Server ($0 recurring fee)',
        language === 'vi' ? 'Bắn lead Zalo / Email tức thì trong 3 giây' : 'Instant lead routing in 3s to chat apps',
        language === 'vi' ? 'Trợ lý AI đọc hiểu tài liệu tư vấn 24/7' : 'AI customer agent answering 24/7',
        language === 'vi' ? 'Bảo hành 12 tháng bao trọn gói' : '12-Month full warranty support',
      ],
    },
  ];

  // Optional Add-ons
  const addonFeatures = [
    {
      id: 'vietqr',
      name: language === 'vi' ? 'Thanh toán trực tuyến & Webhook ngân hàng' : 'Automated Online Checkout & Bank Webhook',
      price: 990000,
      desc:
        language === 'vi'
          ? 'Tự động xác nhận giao dịch chuyển khoản ngân hàng qua Webhook bảo mật.'
          : 'Instant bank webhook confirmation without manual slip checking.',
    },
    {
      id: 'rag-ai',
      name: language === 'vi' ? 'Trợ lý AI Agent trực chat 24/7 (RAG)' : 'AI Knowledge Agent (RAG)',
      price: 1800000,
      desc:
        language === 'vi'
          ? 'Huấn luyện AI trên tài liệu nội bộ, tự động tư vấn và báo giá cho khách.'
          : 'AI assistant trained on internal PDFs & docs answering customers 24/7.',
    },
    {
      id: 'multi-lang',
      name: language === 'vi' ? 'Hỗ trợ Song ngữ (Anh - Việt)' : 'Bilingual Support (English - Vietnamese)',
      price: 800000,
      desc:
        language === 'vi'
          ? 'Giao diện song ngữ chuẩn mực mở rộng tệp khách quốc tế.'
          : 'Flawless language switching for global and local prospects.',
    },
    {
      id: 'crm-sync',
      name: language === 'vi' ? 'Đồng bộ Google Sheets & Bot Báo Tin Nhóm' : 'Google Sheets & Team Notification Bot Sync',
      price: 900000,
      desc:
        language === 'vi'
          ? 'Lead đổ về báo chuông tức thì vào điện thoại nhân viên kinh doanh.'
          : 'Instant lead audio alert dispatched directly to sales reps.',
    },
  ];

  // States
  const param = initialPackage || initialService;
  const [selectedType, setSelectedType] = useState<string>(() => resolvePackageId(param));

  useEffect(() => {
    if (param) {
      const resolved = resolvePackageId(param);
      setSelectedType(resolved);
      const element = document.getElementById('calculator-details');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [param]);

  const [selectedAddons, setSelectedAddons] = useState<string[]>(['vietqr']);
  const [hasVoucher, setHasVoucher] = useState<boolean>(false);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNote, setClientNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectPackageFromCard = (id: string) => {
    setSelectedType(id);
    const element = document.getElementById('calculator-details');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentType = projectTypes.find((t) => t.id === selectedType) || projectTypes[0];
  const addonsTotal = selectedAddons.reduce((acc, currId) => {
    const found = addonFeatures.find((a) => a.id === currId);
    return acc + (found ? found.price : 0);
  }, 0);

  const rawTotal = currentType.basePrice + addonsTotal;
  const discountedTotal = hasVoucher ? Math.round(rawTotal * 0.8) : rawTotal;

  const handleFormSubmit = async (e: React.FormEvent, openZalo = false) => {
    e.preventDefault();
    if (!clientPhone.trim()) return;

    setIsSubmitting(true);
    const addonsListText = selectedAddons
      .map((id) => addonFeatures.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const summaryText = encodeURIComponent(
      `Chào Kỹ sư Đức Cảnh (Paul Labs),\nMình muốn nhận Báo Giá Miễn Phí với cấu hình:\n- Họ tên: ${clientName || 'Khách nhận báo giá'}\n- Số điện thoại/Zalo: ${clientPhone}\n- Loại dự án: ${currentType.name}\n- Tính năng chọn thêm: ${addonsListText || 'Cơ bản'}\n- Trợ giá voucher: ${hasVoucher ? 'Đã áp dụng trợ giá 20%' : 'Chưa áp dụng'}\n- Dự toán: ${formatPrice(discountedTotal)}\n- Ghi chú: ${clientNote || 'Cần tư vấn chi tiết'}`
    );

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: clientName.trim() || 'Khách nhận báo giá',
          phone: clientPhone.trim(),
          source: 'pricing_calculator',
          projectType: currentType.name,
          needs: [currentType.id, ...selectedAddons],
          notes: clientNote.trim(),
          estimatedPrice: discountedTotal,
        }),
      });
      const data = await res.json();
      if (data.ticketId) {
        setTicketId(data.ticketId);
      }
    } catch (err) {
      console.error('Lead submission failed:', err);
    } finally {
      setIsSubmitting(false);
      if (openZalo) {
        window.open(`https://zalo.me/0945553908?text=${summaryText}`, '_blank');
      }
      setIsSuccess(true);
    }
  };

  return (
    <section
      id="quote"
      className={`py-12 md:py-20 relative ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{language === 'vi' ? '— BÁO GIÁ MINH BẠCH & RẺ NHẤT THỊ TRƯỜNG' : '— TRANSPARENT VALUE PRICING'}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Chỉ Cọc 10% Khởi Động' : '10% Deposit Upfront'}
            </span>
          </div>

          {isStandalonePage ? (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {language === 'vi' ? (
                <>
                  Báo giá 6 hạng mục &{' '}
                  <span className="text-sky-500">trợ giá tốt nhất thị trường.</span>
                </>
              ) : (
                <>
                  Itemized 6-Category Pricing &{' '}
                  <span className="text-sky-500">Best Market Rates.</span>
                </>
              )}
            </h1>
          ) : (
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl leading-tight">
              {language === 'vi' ? (
                <>
                  Báo giá 6 hạng mục &{' '}
                  <span className="text-sky-500">trợ giá tốt nhất thị trường.</span>
                </>
              ) : (
                <>
                  Itemized 6-Category Pricing &{' '}
                  <span className="text-sky-500">Best Market Rates.</span>
                </>
              )}
            </h2>
          )}

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? 'Tất cả 6 hạng mục đều được phân tách rõ ràng với mức giá trực tiếp cực rẻ, không gạch giá ảo. Mọi gói bàn giao đều tặng kèm Tên miền .com + Cloud Server 1 năm và Bảo hành bao trọn gói 12 tháng.'
              : 'All 6 categories are distinctly itemized with transparent, market-disrupting pricing. Every deployment includes a free .com domain, 1-year cloud server, and 12-month comprehensive warranty.'}
          </p>

          {/* Non-technical user guide banner */}
          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-sky-500/30 bg-sky-50/70 dark:bg-sky-500/10 p-3.5 sm:p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 shadow-sm">
            <span className="font-bold text-sky-600 dark:text-sky-400">
              💡 {language === 'vi' ? 'Bạn có mẫu sẵn hoặc chưa rõ chuyên môn kỹ thuật?' : 'Have a reference sample or not sure about tech specs?'}
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              {language === 'vi'
                ? 'Không cần bối rối trước bảng giá — bạn chỉ cần gửi link mẫu hoặc tải file tại'
                : 'No need to guess the packages — simply submit your reference link or upload files at'}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-bold text-sky-600 dark:text-sky-400 hover:underline"
            >
              <span>{language === 'vi' ? 'Trang Gửi Mẫu & Upload File →' : 'Sample Submission & Upload Page →'}</span>
            </Link>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 1. DEDICATED 6-CATEGORY PRICING CARDS (BẢO BÁO GIÁ RIÊNG) */}
        {/* ======================================================== */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-sky-500" />
              <span>{language === 'vi' ? 'Bảng Báo Giá 6 Hạng Mục Chuyên Biệt' : 'Dedicated 6-Category Pricing Grid'}</span>
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
              {language === 'vi' ? 'Chọn gói để tùy biến bên dưới' : 'Click any package to customize'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectTypes.map((pkg) => {
              const Icon = pkg.icon;
              const isSelected = selectedType === pkg.id;

              return (
                <div
                  key={pkg.id}
                  className={`card-surface group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 border hover:-translate-y-1 ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/40 dark:bg-sky-500/10 shadow-lg ring-2 ring-sky-500/30'
                      : 'hover:border-sky-400/50'
                  }`}
                >
                  {/* Category Pill & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="rounded-full bg-sky-100 dark:bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-700 dark:text-sky-300">
                        {pkg.categoryBadge}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sky-500 dark:bg-white/5 transition group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition">
                      {pkg.name}
                    </h4>

                    {/* Direct Price - NO STRIKETHROUGH */}
                    <div className="mt-4 mb-2 flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {language === 'vi' ? 'Giá trọn gói từ:' : 'From:'}
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-black text-sky-600 dark:text-sky-400">
                        {formatPrice(pkg.basePrice)}
                      </span>
                    </div>

                    {/* Timeframe */}
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{pkg.days}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {pkg.desc}
                    </p>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2 border-t border-slate-100 dark:border-white/5 pt-4 text-xs">
                      {pkg.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                          <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5">
                    <button
                      type="button"
                      onClick={() => handleSelectPackageFromCard(pkg.id)}
                      className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition ${
                        isSelected
                          ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                          : 'border border-slate-300 dark:border-white/10 bg-white dark:bg-[#121923] text-slate-800 dark:text-slate-200 hover:border-sky-500 hover:text-sky-500'
                      }`}
                    >
                      <span>
                        {isSelected
                          ? language === 'vi'
                            ? '✓ Đang Chọn Gói Này'
                            : '✓ Selected'
                          : language === 'vi'
                          ? 'Chọn Gói Này & Tùy Biến'
                          : 'Select & Customize'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. INTERACTIVE ESTIMATOR & ORDER FORM                    */}
        {/* ======================================================== */}
        <div id="calculator-details" className="pt-6 border-t border-slate-200 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Pickers */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step 1: Selected Project Type */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                    1
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'vi' ? 'Xác nhận loại hình dự án cần triển khai:' : 'Confirm project type:'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {projectTypes.map((type) => {
                    const isSelected = selectedType === type.id;
                    return (
                      <div
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`cursor-pointer rounded-2xl p-4 sm:p-5 transition-all duration-200 border ${
                          isSelected
                            ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-500/10 shadow-md ring-1 ring-sky-500/30'
                            : 'card-surface hover:border-slate-300 dark:hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">
                            {type.name}
                          </span>
                          {isSelected && <Check className="h-4 w-4 text-sky-500 stroke-[3]" />}
                        </div>

                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                          {type.desc}
                        </p>

                        <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-white/5">
                          <span className="text-sky-600 dark:text-sky-400 font-extrabold text-sm font-mono">
                            {formatPrice(type.basePrice)}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 font-medium">
                            {type.days}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Add-on Features */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                    2
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'vi' ? 'Tính năng mong muốn bổ sung (tùy chọn):' : 'Select optional add-ons:'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {addonFeatures.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`cursor-pointer rounded-2xl p-4 transition-all duration-200 border flex items-start gap-3.5 ${
                          isChecked
                            ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-500/10'
                            : 'card-surface hover:border-slate-300 dark:hover:border-white/20'
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                            isChecked
                              ? 'bg-sky-500 border-sky-500 text-white'
                              : 'border-slate-300 dark:border-white/20 bg-transparent'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                        <div className="flex-1">
                          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white block">
                            {addon.name}
                          </span>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{addon.desc}</p>
                          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 block mt-1.5">
                            +{formatPrice(addon.price, false)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: "Lấy Giá Rẻ" Voucher Claim Section */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50/60 p-5 dark:border-amber-500/30 dark:bg-amber-950/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                      <Percent className="h-4 w-4" />
                      <span>
                        {language === 'vi'
                          ? 'Chương Trình Trợ Giá Đặc Biệt Cho Khách Hàng Mới'
                          : 'Special Early-Bird Subsidy Program'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {language === 'vi'
                        ? 'Bấm nút bên phải để áp dụng ngay trợ giá 20% trực tiếp vào bảng dự toán.'
                        : 'Click to claim an instant 20% discount directly on your estimate.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHasVoucher(!hasVoucher)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow ${
                      hasVoucher
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-amber-500 text-white hover:bg-amber-600 active:scale-95'
                    }`}
                  >
                    {hasVoucher
                      ? language === 'vi'
                        ? '✓ Đã Giảm 20% (Hủy)'
                        : '✓ 20% Applied (Remove)'
                      : language === 'vi'
                      ? 'Lấy Giá Rẻ (Giảm thêm 20%)'
                      : 'Claim 20% Discount'}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Live Estimate HUD Card */}
            <div className="lg:col-span-5 sticky top-24">
              <div className="card-surface rounded-2xl p-6 sm:p-7 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-sky-500" />
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                      {language === 'vi' ? 'BẢNG DỰ TOÁN REAL-TIME' : 'REAL-TIME ESTIMATION'}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                    BEST PRICE
                  </span>
                </div>

                {/* Price Display */}
                <div className="rounded-2xl bg-slate-100 p-5 dark:bg-[#0c1219] border border-slate-200/80 dark:border-white/5 mb-6">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-medium uppercase tracking-wide">
                      {language === 'vi' ? 'Hạng mục đã chọn:' : 'Selected Package:'}
                    </span>
                    <span className="font-bold text-sky-600 dark:text-sky-400">
                      {currentType.name}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide block mt-3">
                    {language === 'vi' ? 'Tổng ngân sách dự kiến:' : 'Estimated Package Investment:'}
                  </span>

                  <div className="mt-2 text-3xl sm:text-4xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
                    {formatPrice(discountedTotal, false)}
                  </div>

                  {/* 10% Deposit Callout */}
                  <div className="mt-3 rounded-xl border border-sky-500/25 bg-sky-50 dark:border-sky-500/30 dark:bg-sky-500/10 p-2.5 text-left">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-sky-700 dark:text-sky-300 flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-sky-500" />
                        {language === 'vi' ? 'Chỉ cọc 10% khởi động:' : 'Only 10% Deposit to Kickoff:'}
                      </span>
                      <span className="font-mono font-extrabold text-sky-600 dark:text-sky-400">
                        {formatPrice(Math.round(discountedTotal * 0.1), false)}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                      {language === 'vi'
                        ? 'Nghiệm thu bản demo chạy thực tế mới thanh toán 40% mốc 2.'
                        : 'Pay the next 40% only after approving the live functional demo.'}
                    </p>
                  </div>

                  {hasVoucher && (
                    <span className="inline-block mt-2 text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-500/20 px-2.5 py-0.5 rounded-full">
                      {language === 'vi' ? 'Đã áp dụng trợ giá giảm thêm 20%' : '20% Discount Applied'}
                    </span>
                  )}

                  {/* Free Gifts List */}
                  <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/5 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Gift className="h-3.5 w-3.5 text-emerald-500" />
                        {language === 'vi' ? 'Tên miền .com + Server 1 năm:' : '.com Domain + 1Y Cloud Server:'}
                      </span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                        {language === 'vi' ? '0 đ (Tặng kèm)' : '$0 (Included)'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5 font-medium">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                        {language === 'vi' ? 'Bảo hành trọn gói 12 tháng:' : '12-Month Comprehensive Warranty:'}
                      </span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                        {language === 'vi' ? '0 đ (Bao trọn)' : '$0 (Fully Covered)'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 dark:text-slate-300">
                      <span className="font-medium">
                        {language === 'vi' ? 'Bàn giao 100% Source Code:' : '100% Full Source Code Handover:'}
                      </span>
                      <strong className="text-emerald-600 dark:text-emerald-400 font-bold">
                        {language === 'vi' ? '0 đ (Trọn quyền)' : '$0 (Full Ownership)'}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Form */}
                {isSuccess ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 mx-auto ring-8 ring-emerald-500/10">
                      <Check className="h-7 w-7 stroke-[3]" />
                    </div>

                    <div>
                      {ticketId && (
                        <span className="inline-block px-3 py-1 text-xs font-mono font-bold bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300 rounded-full mb-2">
                          MÃ DỰ TOÁN: #{ticketId}
                        </span>
                      )}
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Tiếp Nhận Dự Toán Thành Công!' : 'Estimate Saved to System!'}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs mx-auto mt-1">
                        {language === 'vi'
                          ? `Hồ sơ đã được lưu vào hệ thống của Paul Labs. Kỹ sư Đức Cảnh sẽ liên hệ trực tiếp qua số ${clientPhone} trong 30 phút.`
                          : `Your estimate is safely recorded in Paul Labs system. Engineer Duc Canh will contact ${clientPhone} within 30 minutes.`}
                      </p>
                    </div>

                    {/* Direct Social Channels */}
                    <div className="pt-3 border-t border-slate-200 dark:border-white/10 space-y-2">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        {language === 'vi' ? 'Kênh liên hệ khẩn cấp 24/7:' : 'Direct channels:'}
                      </div>

                      <a
                        href="https://zalo.me/0945553908"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#0873d1] py-2.5 text-xs font-bold text-white shadow hover:bg-[#1685e6] transition"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[10px] font-black text-[#0873d1]">
                          Z
                        </span>
                        <span>Nhắn Zalo Ngay (0945 553 908)</span>
                      </a>

                      <a
                        href="https://facebook.com/duccanh.paul"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#1877F2] py-2 text-xs font-bold text-white shadow hover:bg-[#166fe5] transition"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[10px] font-black text-[#1877F2]">
                          f
                        </span>
                        <span>Facebook Kỹ Sư (Đức Cảnh)</span>
                      </a>

                      <a
                        href="tel:+84945553908"
                        className="flex items-center justify-center gap-1.5 w-full rounded-xl border border-slate-300 dark:border-white/10 py-2 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-sky-500 transition"
                      >
                        <Phone className="h-3.5 w-3.5 text-sky-500" />
                        <span>Hotline: 0945 553 908</span>
                      </a>
                    </div>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="text-xs text-sky-500 underline pt-2 block mx-auto font-semibold cursor-pointer"
                    >
                      {language === 'vi' ? '← Tính toán cấu hình khác' : '← Configure another project'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleFormSubmit(e, false)} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        {language === 'vi' ? 'Họ và tên của bạn *' : 'Your Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder={language === 'vi' ? 'Ví dụ: Nguyễn Văn Tuấn' : 'e.g. David Miller'}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        {language === 'vi' ? 'Số điện thoại / Zalo để nhận báo giá *' : 'Phone / WhatsApp / Zalo *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="09xx xxx xxx"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                        {language === 'vi' ? 'Ghi chú thêm về dự án' : 'Additional Project Notes'}
                      </label>
                      <input
                        type="text"
                        value={clientNote}
                        onChange={(e) => setClientNote(e.target.value)}
                        placeholder={
                          language === 'vi'
                            ? 'Cần hoàn thành gấp, có sẵn logo...'
                            : 'Specific deadline, branding ready, etc.'
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white"
                      />
                    </div>

                    {/* Dual Action Buttons */}
                    <div className="space-y-2 pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 hover:from-sky-400 hover:to-blue-500 transition active:scale-95 cursor-pointer disabled:opacity-75"
                      >
                        <Send className="h-4 w-4" />
                        <span>
                          {isSubmitting
                            ? language === 'vi'
                              ? 'Đang gửi hồ sơ...'
                              : 'Submitting...'
                            : language === 'vi'
                            ? 'Gửi Trực Tuyến Đến Kỹ Sư Paul Labs'
                            : 'Submit Online to Paul Labs'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleFormSubmit(e, true)}
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-50/80 dark:bg-sky-500/10 py-2.5 text-xs font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition cursor-pointer"
                      >
                        <span>
                          {language === 'vi'
                            ? 'Hoặc Gửi & Mở Chat Zalo (0945 553 908)'
                            : 'Or Submit & Open Zalo (0945 553 908)'}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-1">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>
                        {language === 'vi' ? 'Cam kết không spam, phản hồi trong 30 phút' : 'No spam, reply in 30 mins'}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* All-Inclusive Commitment Box */}
        <div className="mt-12 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 sm:p-5 dark:border-sky-500/30 dark:bg-sky-500/10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
            {language === 'vi' ? (
              <>
                <strong className="text-sky-600 dark:text-sky-400">CAM KẾT MINH BẠCH:</strong> Tất cả chi phí niêm yết trên website Paul Labs là chi phí <strong>TRỌN GÓI</strong> (đã bao gồm Tên miền quốc tế .com + Cloud Server 1 năm + Bảo hành 12 tháng), cam kết không phát sinh bất kỳ khoản phí ẩn nào trong suốt quá trình triển khai.
              </>
            ) : (
              <>
                <strong className="text-sky-400">TRANSPARENT GUARANTEE:</strong> All prices listed on the Paul Labs website are <strong>ALL-INCLUSIVE</strong> (includes international .com domain + 1-year Cloud Server + 12-month warranty), strictly zero hidden costs during implementation.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
