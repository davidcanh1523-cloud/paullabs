'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Workflow,
  Bot,
  Play,
  CheckCircle2,
  Database,
  Send,
  FileText,
  Clock,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';

interface AutomationSectionProps {
  onOpenQuote?: () => void;
  isStandalonePage?: boolean;
  isTeaser?: boolean;
}

export default function AutomationSection({
  onOpenQuote,
  isStandalonePage = false,
  isTeaser = false,
}: AutomationSectionProps) {
  const { language, formatPrice } = useApp();
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // ROI Calculator State
  const [teamSize, setTeamSize] = useState<number>(5);
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);

  const hoursSavedPerMonth = teamSize * hoursPerDay * 22; // 22 working days
  const costSavedPerMonth = Math.round(hoursSavedPerMonth * 85000); // 85k VND per hour average

  const workflowNodes = [
    {
      id: 1,
      title: language === 'vi' ? 'Kích hoạt Webhook' : 'Webhook Trigger',
      subtitle: language === 'vi' ? 'Khách điền Form / Nhắn tin Zalo' : 'Form submitted / New chat',
      icon: Send,
      color: 'text-amber-500',
      badge: 'Input Event',
      log: 'Received: Webhook POST 200 /api/inquiry from prospect',
    },
    {
      id: 2,
      title: language === 'vi' ? 'AI Agent Phân Tích' : 'AI Agent Extraction',
      subtitle: language === 'vi' ? 'GPT-4o trích xuất nhu cầu & ngân sách' : 'Extract budget, timeline & intent',
      icon: Bot,
      color: 'text-sky-500',
      badge: 'RAG Pipeline',
      log: 'AI Reasoning: Lead categorized as High Priority (Web + n8n)',
    },
    {
      id: 3,
      title: language === 'vi' ? 'Ghi Dữ Liệu CRM' : 'CRM & Sheet Sync',
      subtitle: language === 'vi' ? 'Đồng bộ PostgreSQL & Google Sheet' : 'Instant PostgreSQL & Sheet sync',
      icon: Database,
      color: 'text-emerald-500',
      badge: 'Database Sync',
      log: 'Database: Record synced to CRM database #L-9812',
    },
    {
      id: 4,
      title: language === 'vi' ? 'Báo Động Tức Thì' : 'Instant Alert Ping',
      subtitle: language === 'vi' ? 'Báo chuông Zalo & Điện thoại kỹ sư' : 'Direct chime to Lead Engineer phone',
      icon: Cpu,
      color: 'text-indigo-500',
      badge: 'Notification',
      log: 'Dispatch: Audio chime sent to Duc Canh via Zalo webhook',
    },
    {
      id: 5,
      title: language === 'vi' ? 'Tự Động Xuất Báo Giá' : 'Automated Proposal',
      subtitle: language === 'vi' ? 'Tạo file PDF gửi khách trong 10s' : 'Instant PDF quote delivered to client',
      icon: FileText,
      color: 'text-cyan-500',
      badge: 'Execution Done',
      log: 'Success: Quote estimate PDF generated & dispatched',
    },
  ];

  const runSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(1);

    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      if (current > 5) {
        clearInterval(interval);
        setTimeout(() => {
          setIsSimulating(false);
          setActiveStep(5);
        }, 800);
      } else {
        setActiveStep(current);
      }
    }, 700);
  };

  return (
    <section
      id="automation"
      className={`py-12 md:py-20 relative ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{language === 'vi' ? '— TỰ ĐỘNG HÓA N8N & AI AGENTS' : '— N8N AUTOMATION & AI AGENTS'}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Self-Hosted Trọn Đời (0đ Phí Hàng Tháng)' : 'Self-Hosted Lifetime ($0 Monthly)'}
            </span>
          </div>

          {isStandalonePage ? (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {language === 'vi' ? (
                <>
                  Tự động hóa thông minh:{' '}
                  <span className="text-sky-500">Loại bỏ 90% thao tác lặp lại.</span>
                </>
              ) : (
                <>
                  Intelligent Automation:{' '}
                  <span className="text-sky-500">Eliminate 90% repetitive work.</span>
                </>
              )}
            </h1>
          ) : (
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl leading-tight">
              {language === 'vi' ? (
                <>
                  Tự động hóa thông minh:{' '}
                  <span className="text-sky-500">Loại bỏ 90% thao tác lặp lại.</span>
                </>
              ) : (
                <>
                  Intelligent Automation:{' '}
                  <span className="text-sky-500">Eliminate 90% repetitive work.</span>
                </>
              )}
            </h2>
          )}

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? 'Xây dựng các luồng n8n tự lưu trữ độc lập (Self-hosted) kết hợp AI Agent. Dữ liệu chạy mượt mà giữa Website, Zalo, Google Sheets, phần mềm kế toán và đội ngũ sale 24/7.'
              : 'Deploy self-hosted n8n pipelines augmented by AI agents. Data moves instantly across ad forms, messaging channels, CRM databases, and fulfillment staff around the clock.'}
          </p>
        </div>

        {/* Feature 1: Interactive Workflow Simulator */}
        <div className="card-surface rounded-2xl p-6 sm:p-8 shadow-xl mb-12 border border-slate-200 dark:border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <Workflow className="h-5 w-5 text-sky-500" />
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {language === 'vi'
                    ? 'Mô Phỏng Trực Quan Một Luồng n8n Thực Tế'
                    : 'Interactive Live Pipeline Visualizer'}
                </h3>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {language === 'vi'
                  ? 'Bấm nút để kích hoạt tín hiệu chạy xuyên suốt các Node trong hệ thống'
                  : 'Click the button to simulate live data flowing through n8n nodes'}
              </p>
            </div>

            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-bold transition shadow-md ${
                isSimulating
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 cursor-wait'
                  : 'bg-sky-500 text-white hover:bg-sky-400 active:scale-95'
              }`}
            >
              <Play className={`h-4 w-4 ${isSimulating ? 'animate-spin' : ''}`} />
              <span>
                {isSimulating
                  ? language === 'vi'
                    ? 'Đang chạy mô phỏng...'
                    : 'Simulating flow...'
                  : language === 'vi'
                  ? 'Kích hoạt chạy luồng →'
                  : 'Run Simulation →'}
              </span>
            </button>
          </div>

          {/* Nodes Visualizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflowNodes.map((node) => {
              const Icon = node.icon;
              const isPastOrCurrent = activeStep >= node.id;
              const isCurrent = activeStep === node.id;

              return (
                <div
                  key={node.id}
                  className={`relative rounded-xl border p-4 transition-all duration-300 ${
                    isCurrent
                      ? 'border-sky-500 bg-sky-50/70 shadow-lg ring-2 ring-sky-500/30 dark:bg-sky-500/10'
                      : isPastOrCurrent
                      ? 'border-emerald-500/50 bg-emerald-50/30 dark:bg-emerald-500/5'
                      : 'border-slate-200 bg-slate-50/50 dark:border-white/5 dark:bg-[#0d131c]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      NODE 0{node.id}
                    </span>
                    <span
                      className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        isCurrent
                          ? 'bg-sky-500 text-white animate-pulse'
                          : isPastOrCurrent
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                          : 'bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-400'
                      }`}
                    >
                      {node.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg transition-transform ${
                        isCurrent ? 'scale-110' : ''
                      } ${
                        isPastOrCurrent
                          ? 'bg-sky-500/10 ' + node.color
                          : 'bg-slate-200 text-slate-400 dark:bg-white/5'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                      {node.title}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {node.subtitle}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-white/5 text-[10px] font-mono">
                    {isCurrent ? (
                      <span className="text-sky-600 dark:text-sky-400 font-semibold animate-pulse">
                        ● Processing...
                      </span>
                    ) : isPastOrCurrent ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Done
                      </span>
                    ) : (
                      <span className="text-slate-400">Chờ tín hiệu</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Console Log Bar */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-950 px-4 py-3 font-mono text-xs text-slate-300 dark:border-white/10 flex items-center justify-between overflow-x-auto">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span className="text-emerald-400 font-bold shrink-0">Console:</span>
              <span className="text-slate-300 truncate">
                {activeStep > 0
                  ? workflowNodes[activeStep - 1]?.log
                  : language === 'vi'
                  ? 'Hệ thống đang chờ. Bấm nút "Kích hoạt chạy luồng" để quan sát.'
                  : 'Idle. Click "Run Simulation" to watch execution.'}
              </span>
            </div>
            <span className="hidden sm:inline text-[11px] text-slate-400 shrink-0">
              ENGINE: n8n + FASTAPI
            </span>
          </div>
        </div>

        {/* Teaser CTA on Homepage */}
        {isTeaser ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-sky-500/20 bg-sky-50/60 dark:border-white/10 dark:bg-[#121923] p-5 sm:p-6">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'vi'
                  ? 'Muốn tính toán doanh nghiệp của bạn tiết kiệm được bao nhiêu tiền mỗi tháng?'
                  : 'Want to calculate how much money and time your team can save?'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {language === 'vi'
                  ? 'Sử dụng công cụ tính ROI tự động, xem 4 mẫu luồng n8n thực tế và nhận tư vấn giải pháp 0đ.'
                  : 'Use our interactive ROI calculator, inspect 4 live n8n workflows, and request a free setup.'}
              </p>
            </div>
            <Link
              href="/automation"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-sky-400 transition"
            >
              <span>{language === 'vi' ? 'Khám Phá Giải Pháp n8n & ROI →' : 'Explore n8n Solutions & ROI →'}</span>
            </Link>
          </div>
        ) : (
          /* Feature 2: Interactive ROI Calculator (on Standalone /automation Page) */
          <div className="card-surface rounded-2xl p-6 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-200 dark:border-white/5">
            <div className="lg:col-span-7">
              <div className="text-xs sm:text-sm font-bold tracking-wider text-sky-500 uppercase mb-2">
                {language === 'vi' ? 'CÔNG CỤ TÍNH HIỆU QUẢ KINH TẾ' : 'ROI SAVINGS CALCULATOR'}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {language === 'vi'
                  ? 'Doanh nghiệp bạn tiết kiệm được bao nhiêu mỗi tháng?'
                  : 'How much time and payroll can your business save?'}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'vi'
                  ? 'Các thao tác thủ công như copy paste thông tin đơn, chia lead, nhắn tin xác nhận tiêu tốn hàng trăm giờ làm việc. Hãy kéo thanh trượt để xem con số thực tế bạn giữ lại được.'
                  : 'Manual tasks like copying form entries, sorting leads, and dispatching invoices burn hundreds of hours every month. Move the sliders to see your savings.'}
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm font-bold mb-2">
                    <span className="text-slate-800 dark:text-slate-200">
                      {language === 'vi' ? 'Số nhân sự kinh doanh / trực đơn:' : 'Team size (Sales / Admin staff):'}
                    </span>
                    <span className="font-mono text-sky-600 dark:text-sky-400 text-base font-extrabold">
                      {teamSize} {language === 'vi' ? 'nhân sự' : 'members'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 rounded-lg cursor-pointer bg-slate-200 dark:bg-slate-800"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>1</span>
                    <span>15</span>
                    <span>30</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm font-bold mb-2">
                    <span className="text-slate-800 dark:text-slate-200">
                      {language === 'vi' ? 'Số giờ lặp lại mỗi ngày/người:' : 'Repetitive hours per day/person:'}
                    </span>
                    <span className="font-mono text-sky-600 dark:text-sky-400 text-base font-extrabold">
                      {hoursPerDay} {language === 'vi' ? 'giờ/ngày' : 'hours/day'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="6"
                    step="0.5"
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(Number(e.target.value))}
                    className="w-full accent-sky-500 h-2 rounded-lg cursor-pointer bg-slate-200 dark:bg-slate-800"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>30m</span>
                    <span>3h</span>
                    <span>6h</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Metric */}
            <div className="lg:col-span-5 rounded-2xl border border-sky-500/30 bg-sky-50/50 dark:bg-[#0c131d] p-6 sm:p-8 text-center relative shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {language === 'vi' ? 'ƯỚC TÍNH TIẾT KIỆM MỖI THÁNG' : 'ESTIMATED MONTHLY SAVINGS'}
              </span>

              <div className="mt-4 text-3xl sm:text-4xl font-black text-sky-600 dark:text-sky-400 font-mono">
                {hoursSavedPerMonth.toLocaleString('vi-VN')}{' '}
                <span className="text-lg text-slate-900 dark:text-white font-sans">
                  {language === 'vi' ? 'Giờ' : 'Hours'}
                </span>
              </div>

              <div className="mt-2 text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
                ≈ {formatPrice(costSavedPerMonth, false)} / {language === 'vi' ? 'tháng' : 'month'}
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'vi'
                  ? 'Hệ thống tự động hóa n8n hoàn vốn đầu tư chỉ trong vòng 1 đến 2 tháng vận hành đầu tiên.'
                  : 'A dedicated n8n automation pipeline pays for itself within the first 1 to 2 months of operation.'}
              </p>

              <Link
                href="/pricing?package=automation#calculator-details"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 hover:bg-sky-400 transition active:scale-95"
              >
                <span>{language === 'vi' ? 'Thiết Kế Luồng Tự Động Hóa Cho Tôi →' : 'Design an Automation Flow →'}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}