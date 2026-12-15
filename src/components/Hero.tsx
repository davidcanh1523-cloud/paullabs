'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '../context/AppContext';
import { ArrowRight, Sparkles, Gift, ShieldCheck, Zap, Lock, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const { language } = useApp();

  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 tech-grid">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[650px] rounded-full bg-sky-500/10 dark:bg-sky-500/15 blur-[120px] filter" />

      <div className="section-shell relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-7">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-sky-700 backdrop-blur-md dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>
                {language === 'vi'
                  ? 'STUDIO THIẾT KẾ WEB & GIẢI PHÁP SỐ DOANH NGHIỆP'
                  : 'BESPOKE WEB DESIGN & DIGITAL STUDIO'}
              </span>
              <span className="h-3 w-px bg-sky-300 dark:bg-sky-500/30" />
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                {language === 'vi' ? 'TẶNG DOMAIN + SERVER 1 NĂM' : 'FREE DOMAIN + SERVER'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              {language === 'vi' ? (
                <>
                  Thiết kế Website, Web App &{' '}
                  <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-400 bg-clip-text text-transparent">
                    Ứng dụng AI Chuyên Sâu
                  </span>{' '}
                  cho doanh nghiệp
                </>
              ) : (
                <>
                  High-Performance Web Design &{' '}
                  <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Applied AI Solutions
                  </span>{' '}
                  for Growth
                </>
              )}
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'vi' ? (
                <>
                  Paul Labs đồng hành kiến tạo website bán hàng, web app quản trị bảo mật cao và các tool tự động hóa vận hành. Chúng tôi ứng dụng AI hiện đại để rút ngắn 70% thời gian thực hiện, đem lại <strong className="text-slate-900 dark:text-white font-bold">mức giá rẻ hơn 40% thị trường</strong> cùng chính sách <strong className="text-sky-500 dark:text-sky-400 font-bold">Bảo hành 12 tháng bao trọn gói</strong>.
                </>
              ) : (
                <>
                  Paul Labs engineers high-converting websites, secure enterprise web apps, and automated workflow tools. Powered by applied AI, we slash project turnaround by 70% to deliver <strong className="text-slate-900 dark:text-white font-bold">40% lower costs</strong> backed by a <strong className="text-sky-500 dark:text-sky-400 font-bold">12-Month Comprehensive Warranty</strong>.
                </>
              )}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="group flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 hover:shadow-sky-500/35 active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                <span>{language === 'vi' ? 'Nhận Báo Giá Rẻ Nhất (0đ Phí Khảo Sát)' : 'Get Best Quote (0đ Consult)'}</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <Link
                href="/demos"
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400 active:scale-95 shadow-sm"
              >
                <span>{language === 'vi' ? 'Xem 27+ Mẫu Demo & Tool Sẵn Có' : 'Explore 27+ Pre-built Demos'}</span>
              </Link>
            </div>

            {/* Value Highlights */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-sky-500 sm:text-3xl font-mono">
                  10%
                </span>
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {language === 'vi' ? 'Chỉ cọc 10% để bắt đầu' : 'Only 10% Deposit Upfront'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 sm:text-3xl font-mono">
                  12 Th
                </span>
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {language === 'vi' ? 'Bảo hành trọn gói 12 tháng' : '12-Month Full Warranty'}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-sky-600 dark:text-sky-400 sm:text-3xl font-mono">
                  -40%
                </span>
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {language === 'vi' ? 'Chi phí rẻ hơn thị trường' : 'Lower Cost via AI'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Engineer & Customer Value HUD (NO FRAMEWORK JARGON) */}
          <div className="lg:col-span-5">
            <div className="card-surface relative rounded-2xl p-1 overflow-hidden shadow-2xl">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-3 dark:border-white/10 dark:bg-[#0c1219]">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 ml-2">
                    paul-labs // client-guarantees.spec
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>ONLINE 24/7</span>
                </div>
              </div>

              {/* Window Content: Customer Benefits (NO GEEK JARGON) */}
              <div className="p-5 space-y-3.5 bg-white dark:bg-[#0f1722] text-sm">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2.5">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'vi' ? 'Chính sách ưu đãi:' : 'Promotional Perk:'}
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    Tặng Domain .com + Cloud 1 Năm
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2.5">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'vi' ? 'Chính sách bảo hành:' : 'Warranty Policy:'}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    12 Tháng Bao Trọn Gói (Hỗ trợ 24/7)
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2.5">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'vi' ? 'Tiến độ bàn giao:' : 'Delivery Velocity:'}
                  </span>
                  <span className="font-semibold text-sky-600 dark:text-sky-400">
                    24h - 48h (Cho các bản demo dựng sẵn)
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2.5">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    {language === 'vi' ? 'Bản quyền & Mã nguồn:' : 'Source Code Handover:'}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    Bàn giao 100% Full Code (Không khóa)
                  </span>
                </div>

                {/* Profile contact card */}
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#151c24] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-sky-500 shrink-0">
                      <Image
                        src="/assets/avt.jpg"
                        alt="Nguyễn Đức Cảnh"
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        Đức Cảnh (Paul)
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {language === 'vi' ? 'Kỹ sư trực tiếp trao đổi 1:1' : 'Lead Engineering Consult'}
                      </div>
                    </div>
                  </div>

                  <a
                    href="https://zalo.me/0945553908"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-lg bg-[#0873d1] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1685e6] transition shadow-sm"
                  >
                    <span>Chat Zalo →</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
