'use client';

import Link from 'next/link';
import Logo from './Logo';
import { useApp } from '../context/AppContext';
import { DEMO_PROJECTS } from '../data/labData';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const { language } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#070b10] text-slate-600 dark:text-slate-400 pt-16 pb-12 transition-colors">
      <div className="section-shell">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo showTagline={true} />

            <p className="text-sm leading-relaxed max-w-sm text-slate-600 dark:text-slate-400">
              {language === 'vi'
                ? 'Paul Labs chuyên thiết kế website doanh nghiệp chuyển đổi cao, xây dựng web app quản trị và quy trình tự động hóa n8n. Làm việc 1:1 trực tiếp với Kỹ sư Trưởng.'
                : 'Paul Labs crafts high-performance bespoke websites, custom SaaS web apps, and automated business workflows. Work directly 1:1 with Lead Engineering.'}
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {language === 'vi' ? 'SẴN SÀNG TIẾP NHẬN DỰ ÁN MỚI' : 'ACCEPTING NEW PROJECTS'}
              </span>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com/duccanh.paul"
                target="_blank"
                rel="noreferrer"
                title="Facebook Đức Cảnh"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400 transition"
              >
                <span className="text-xs font-bold">FB</span>
              </a>
              <a
                href="https://instagram.com/duccanh.paul"
                target="_blank"
                rel="noreferrer"
                title="Instagram @duccanh.paul"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-pink-500 hover:text-pink-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-pink-400 transition"
              >
                <span className="text-xs font-bold">IG</span>
              </a>
              <a
                href="https://linkedin.com/in/nguyenduccanh-paul"
                target="_blank"
                rel="noreferrer"
                title="LinkedIn Nguyễn Đức Cảnh"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400 transition"
              >
                <span className="text-xs font-bold">IN</span>
              </a>
              <a
                href="https://zalo.me/0945553908"
                target="_blank"
                rel="noreferrer"
                title="Zalo 0945 553 908"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400 transition"
              >
                <span className="text-xs font-bold text-[#0873d1]">ZL</span>
              </a>
            </div>
          </div>

          {/* Separate Pages Navigation */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {language === 'vi' ? 'Điều Hướng Website' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-sky-500 transition">
                  {language === 'vi' ? 'Trang chủ' : 'Home'}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky-500 transition">
                  {language === 'vi' ? 'Giới thiệu & Triết lý' : 'About Studio'}
                </Link>
              </li>
              <li>
                <Link href="/demos" className="hover:text-sky-500 transition font-semibold text-sky-600 dark:text-sky-400">
                  {language === 'vi'
                    ? `Sản phẩm demo (${DEMO_PROJECTS.length} mẫu)`
                    : `Demo Showcase (${DEMO_PROJECTS.length})`}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-sky-500 transition">
                  {language === 'vi' ? 'Dịch vụ cốt lõi' : 'Services & Scope'}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-sky-500 transition font-semibold text-sky-600 dark:text-sky-400">
                  {language === 'vi' ? 'Bảng giá 6 hạng mục' : 'Pricing (6 Categories)'}
                </Link>
              </li>
              <li>
                <Link href="/automation" className="hover:text-sky-500 transition">
                  {language === 'vi' ? 'Tự động hóa n8n & AI' : 'Automation & AI Hub'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sky-500 transition font-medium">
                  {language === 'vi' ? 'Liên hệ & Gửi mẫu riêng' : 'Contact & Submit Sample'}
                </Link>
              </li>
              <li>
                <Link href="/policy" className="hover:text-sky-500 transition text-slate-500 dark:text-slate-400">
                  {language === 'vi' ? 'Điều khoản & Chính sách' : 'Terms & Policies'}
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-sky-500 transition font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1">
                  <span>{language === 'vi' ? 'Nhận báo giá 0đ' : 'Get Free Quote'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Core tech -> Value Capabilities */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {language === 'vi' ? 'Cam Kết Chất Lượng' : 'Quality Standards'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="font-semibold text-sky-600 dark:text-sky-400">
                {language === 'vi' ? '✓ Chỉ cọc 10% khởi động' : '✓ 10% Deposit to Kickoff'}
              </li>
              <li>{language === 'vi' ? '✓ Tặng Domain .com + Cloud Server 1 năm' : '✓ Free Domain & Server 1 Year'}</li>
              <li>{language === 'vi' ? '✓ Bảo hành bao trọn gói 12 tháng' : '✓ 12-Month Comprehensive Warranty'}</li>
              <li>{language === 'vi' ? '✓ Bàn giao 100% Full Source Code' : '✓ 100% Full Code Ownership'}</li>
              <li>{language === 'vi' ? '✓ Hỗ trợ kỹ thuật 1:1 Kỹ sư Trưởng' : '✓ Direct 1:1 Lead Engineer'}</li>
              <li>{language === 'vi' ? '✓ Tự động hóa n8n & Công cụ nội bộ' : '✓ Custom Tools & n8n Automation'}</li>
              <li>{language === 'vi' ? '✓ Bảo mật thông tin, không phát sinh' : '✓ Enterprise-grade Security'}</li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {language === 'vi' ? 'Liên Hệ Trực Tiếp' : 'Direct Contact'}
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky-500 shrink-0" />
                <a href="tel:+84945553908" className="text-slate-900 dark:text-white font-semibold hover:text-sky-500">
                  0945 553 908
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0873d1] text-[10px] font-bold text-white shrink-0">
                  Z
                </span>
                <a
                  href="https://zalo.me/0945553908"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-500 font-medium"
                >
                  Zalo: 0945 553 908
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#1877F2] text-[10px] font-bold text-white shrink-0">
                  f
                </span>
                <a
                  href="https://facebook.com/duccanh.paul"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-500 font-medium"
                >
                  Facebook: Đức Cảnh
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0A66C2] text-[10px] font-bold text-white shrink-0">
                  in
                </span>
                <a
                  href="https://linkedin.com/in/nguyenduccanh-paul"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-500 font-medium"
                >
                  LinkedIn: Đức Cảnh
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky-500 shrink-0" />
                <a
                  href="mailto:nguyenduccanh1523@gmail.com"
                  className="hover:text-sky-500 truncate max-w-[180px]"
                >
                  nguyenduccanh1523@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin className="h-4 w-4 text-sky-500 shrink-0" />
                <span>Hà Nội, Việt Nam</span>
              </div>
            </div>
          </div>
        </div>

        {/* All-Inclusive Commitment Box */}
        <div className="mt-8 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 sm:p-5 dark:border-sky-500/30 dark:bg-sky-500/10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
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

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            &copy; 2026 <strong>Paul Labs</strong>. {language === 'vi' ? 'Phát triển bởi' : 'Developed by'}{' '}
            <span className="font-semibold text-slate-900 dark:text-white">Nguyễn Đức Cảnh (Paul)</span>.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/policy" className="hover:text-sky-500 transition font-medium">
              {language === 'vi' ? 'Chính sách bảo hành & Cọc 10%' : 'Warranty & 10% Deposit Policy'}
            </Link>
            <span>•</span>
            <Link href="/policy" className="hover:text-sky-500 transition font-medium">
              {language === 'vi' ? 'Điều khoản & Bảo mật' : 'Terms & Privacy'}
            </Link>
            <span>•</span>
            <Link 
              href="/admin/leads" 
              className="inline-flex items-center gap-1.5 text-slate-500 hover:text-sky-500 transition font-semibold"
              title="Trang quản trị khách hàng & đơn yêu cầu"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>{language === 'vi' ? 'Quản Trị Yêu Cầu (Admin)' : 'Admin Portal'}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
