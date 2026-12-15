'use client';

import { useApp } from '../context/AppContext';
import { CheckCircle2, XCircle, ShieldCheck, Coins, Bot, Database, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface AboutSectionProps {
  isStandalonePage?: boolean;
  isTeaser?: boolean;
}

export default function AboutSection({
  isStandalonePage = false,
  isTeaser = false,
}: AboutSectionProps) {
  const { language } = useApp();

  const pillars = [
    {
      icon: ShieldCheck,
      title: language === 'vi' ? 'Làm việc 1:1 với Kỹ sư Trưởng' : 'Direct 1:1 with Lead Engineer',
      desc:
        language === 'vi'
          ? 'Không qua nhân viên sale hay trung gian. Mọi yêu cầu kỹ thuật được mổ xẻ trực tiếp với Đức Cảnh, đảm bảo giải pháp chính xác và tiết kiệm chi phí nhất.'
          : 'Zero sales middlemen or junior handoffs. Every technical spec is directly engineered with Duc Canh for maximum precision and cost efficiency.',
    },
    {
      icon: Coins,
      title: language === 'vi' ? 'Chỉ Cọc 10% Khởi Động Dự Án' : '10% Deposit Upfront Commitment',
      desc:
        language === 'vi'
          ? 'Không ép cọc 30% - 50% như nơi khác. Bạn chỉ cần cọc 10% để khởi động và duyệt thiết kế; nghiệm thu bản demo chạy thực tế mới thanh toán mốc tiếp theo.'
          : 'Zero financial risk. Only a 10% deposit is required to kick off UI design; pay the next milestone only after inspecting a working live demo.',
    },
    {
      icon: Bot,
      title: language === 'vi' ? 'Tư duy Tự động hóa & AI First' : 'AI & Automation-First Mindset',
      desc:
        language === 'vi'
          ? 'Mỗi website hay hệ thống bàn giao đều được tích hợp sẵn luồng tự động hóa n8n hoặc AI Agent để tự động lấy đơn, gửi thông báo Zalo và đồng bộ dữ liệu.'
          : 'Every project comes ready with n8n automation pipelines or smart AI assistants to capture leads, dispatch notifications, and sync databases automatically.',
    },
    {
      icon: Database,
      title: language === 'vi' ? 'Sở hữu 100% Mã Nguồn (No Lock-in)' : '100% Full Code Ownership',
      desc:
        language === 'vi'
          ? 'Toàn bộ mã nguồn, cơ sở dữ liệu và bản thiết kế thuộc sở hữu vĩnh viễn của bạn. Không phát sinh phí duy trì hàng tháng vô lý.'
          : 'Complete source code, database schemas, and assets belong to you forever. No monthly platform lock-ins or arbitrary recurring rent.',
    },
  ];

  const comparison = [
    {
      factor: language === 'vi' ? 'Chính sách thanh toán' : 'Payment Milestone Policy',
      paulLabs:
        language === 'vi'
          ? 'Chỉ cọc 10% khởi động, nghiệm thu demo thực tế trước'
          : 'Only 10% deposit upfront, approve live demo first',
      others:
        language === 'vi'
          ? 'Bắt buộc cọc 30% - 50% ngay từ đầu'
          : 'Mandatory 30% - 50% upfront before seeing anything',
    },
    {
      factor: language === 'vi' ? 'Người trực tiếp trao đổi & xây dựng' : 'Who builds your product',
      paulLabs:
        language === 'vi' ? 'Lead Engineer (Đức Cảnh) trực tiếp tư vấn' : 'Lead Engineer (Duc Canh) directly builds',
      others: language === 'vi' ? 'Nhân viên sales truyền đạt lại cho dev' : 'Sales reps briefing junior developers',
    },
    {
      factor: language === 'vi' ? 'Khả năng mở rộng & Tự động hóa' : 'Extensibility & Automation',
      paulLabs:
        language === 'vi'
          ? 'Sẵn sàng tích hợp AI Agent, n8n, Zalo / Email Webhook'
          : 'Ready for AI Agents, n8n, Zalo / Email Webhooks',
      others: language === 'vi' ? 'Khó mở rộng, phải thao tác thủ công' : 'Rigid architecture, manual workflows',
    },
    {
      factor: language === 'vi' ? 'Quyền sở hữu mã nguồn' : 'Source Code Ownership',
      paulLabs:
        language === 'vi' ? 'Bàn giao 100% Full Source Code & Database' : '100% Full Source Code Handover',
      others: language === 'vi' ? 'Khóa trên nền tảng riêng, thu phí duy trì' : 'Proprietary lock-in with monthly rent',
    },
  ];

  return (
    <section
      id="about"
      className={`py-12 md:py-20 relative ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}
    >
      <div className="section-shell">
        {/* Section Header */}
        <div className="max-w-4xl mb-10">
          <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{language === 'vi' ? '— VỀ CHÚNG TÔI & PHƯƠNG CHÂM LÀM VIỆC' : '— ABOUT US & PHILOSOPHY'}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Chỉ Cọc 10% Khởi Động' : '10% Deposit Upfront'}
            </span>
          </div>

          {isStandalonePage ? (
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {language === 'vi' ? (
                <>
                  Tập trung vào hiệu quả kinh doanh,{' '}
                  <span className="text-sky-500">không phải chỉ là những dòng code.</span>
                </>
              ) : (
                <>
                  Focused on business impact,{' '}
                  <span className="text-sky-500">not just lines of code.</span>
                </>
              )}
            </h1>
          ) : (
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl leading-tight">
              {language === 'vi' ? (
                <>
                  Tập trung vào hiệu quả kinh doanh,{' '}
                  <span className="text-sky-500">không phải chỉ là những dòng code.</span>
                </>
              ) : (
                <>
                  Focused on business impact,{' '}
                  <span className="text-sky-500">not just lines of code.</span>
                </>
              )}
            </h2>
          )}

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? 'Paul Labs là studio công nghệ chuyên thiết kế website, web app và tự động hóa do Nguyễn Đức Cảnh (Paul) sáng lập. Chúng tôi loại bỏ các thủ tục trung gian cồng kềnh của agency truyền thống để mang lại sản phẩm chuẩn chỉ nhất với tiến độ nhanh nhất.'
              : 'Paul Labs is a specialized digital studio founded by Duc Canh (Paul). We eliminate bloated agency bureaucracies so you work directly with engineering leadership for faster, higher-quality outcomes.'}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="card-surface rounded-2xl p-6 sm:p-7 transition duration-300 hover:-translate-y-1 shadow-sm border border-slate-200 dark:border-white/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Teaser CTA on Homepage */}
        {isTeaser ? (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-sky-500/20 bg-sky-50/60 dark:border-white/10 dark:bg-[#121923] p-5 sm:p-6">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'vi'
                  ? 'Muốn tìm hiểu sâu hơn về quy trình làm việc & cam kết bảo hành?'
                  : 'Want to learn more about our workflow & warranty commitments?'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {language === 'vi'
                  ? 'Xem bảng so sánh minh bạch với agency truyền thống, chính sách cọc 10% và hợp đồng bàn giao.'
                  : 'Check out the transparent comparison, 10% deposit milestones, and full handover terms.'}
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-sky-400 transition"
            >
              <span>{language === 'vi' ? 'Xem Giới Thiệu Chi Tiết →' : 'Read Full About Page →'}</span>
            </Link>
          </div>
        ) : (
          /* Full Comparison Table on Standalone /about Page */
          <div className="card-surface rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-white/10">
            <div className="border-b border-slate-200 bg-slate-100/70 p-5 sm:p-6 dark:border-white/10 dark:bg-[#121923]">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{language === 'vi' ? 'Bảng So Sánh Minh Bạch:' : 'Transparent Comparison:'}</span>
                <span className="text-sky-600 dark:text-sky-400 font-extrabold">Paul Labs</span>
                <span className="text-slate-500 dark:text-slate-400 font-normal text-sm sm:text-base">
                  {language === 'vi' ? 'vs Agency truyền thống' : 'vs Generic Agencies'}
                </span>
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-white/10 dark:bg-[#0c1219] dark:text-slate-400">
                    <th className="p-4 sm:p-5">{language === 'vi' ? 'Tiêu chí' : 'Criteria'}</th>
                    <th className="p-4 sm:p-5 text-sky-600 dark:text-sky-400 bg-sky-50/50 dark:bg-sky-500/5">
                      Paul Labs
                    </th>
                    <th className="p-4 sm:p-5">{language === 'vi' ? 'Agency thông thường' : 'Others'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm dark:divide-white/5">
                  {comparison.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition">
                      <td className="p-4 sm:p-5 font-semibold text-slate-900 dark:text-white">{row.factor}</td>
                      <td className="p-4 sm:p-5 text-emerald-600 dark:text-emerald-400 font-bold bg-sky-50/50 dark:bg-sky-500/5 flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" />
                        <span>{row.paulLabs}</span>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        <span>{row.others}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}