'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';
import Logo from './Logo';
import {
  Sun,
  Moon,
  Menu,
  X,
  Phone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { language, toggleLanguage, theme, toggleTheme, t } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.demos'), href: '/demos' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.pricing'), href: '/pricing' },
    { name: t('nav.automation'), href: '/automation' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4 transition-all">
      <nav className="mx-auto flex h-14 md:h-15 max-w-7xl items-center justify-between rounded-full border border-slate-200/80 bg-white/85 px-3.5 sm:px-5 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c1219]/85 dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-colors">
        {/* Brand Logo */}
        <Logo showTagline={false} />

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(link.href + '/');

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs xl:text-[13px] font-medium tracking-tight transition-all duration-200 ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400 font-semibold ring-1 ring-sky-500/25 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Action Tools: Language, Theme & Quote Button */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher Capsule */}
          <button
            onClick={toggleLanguage}
            title={language === 'vi' ? 'Chuyển sang Tiếng Anh' : 'Switch to Vietnamese'}
            className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/70 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400 whitespace-nowrap cursor-pointer"
          >
            <span className="text-xs">{language === 'vi' ? '🇻🇳' : '🇬🇧'}</span>
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {language === 'vi' ? 'VI' : 'EN'}
            </span>
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Mode"
            title={theme === 'dark' ? 'Chuyển giao diện Sáng' : 'Chuyển giao diện Tối'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 bg-slate-100/70 text-slate-700 transition hover:border-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-400 transition hover:rotate-45" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-sky-600 transition" />
            )}
          </button>

          {/* Quick Call hotline (on wider screens) */}
          <a
            href="tel:+84945553908"
            className="hidden 2xl:flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/70 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-white whitespace-nowrap"
            title="Gọi trực tiếp Kỹ sư"
          >
            <Phone className="h-3 w-3 text-sky-500" />
            <span className="font-semibold text-xs">0945 553 908</span>
          </a>

          {/* Primary CTA: Nhận báo giá */}
          <Link
            href="/quote"
            className="group flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 sm:px-4 py-1.5 text-xs sm:text-[13px] font-bold text-white shadow-md shadow-sky-500/20 transition hover:from-sky-400 hover:to-blue-500 hover:shadow-sky-500/35 active:scale-95 whitespace-nowrap shrink-0"
          >
            <span>{t('nav.quote')}</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white lg:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#0c131d]/95 lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(link.href + '/');

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400 font-bold'
                      : 'text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              );
            })}

            <Link
              href="/policy"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <span>{language === 'vi' ? 'Điều khoản & Chính sách (Cọc 10%)' : 'Terms & Policies (10% Deposit)'}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </Link>

            <Link
              href="/admin/leads"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400"
            >
              <span>{language === 'vi' ? 'Quản trị Yêu cầu & Leads (Admin)' : 'Admin Dashboard'}</span>
              <span className="text-[10px] font-mono bg-sky-500/10 text-sky-500 px-2 py-0.5 rounded-full">Admin</span>
            </Link>

            <div className="mt-3 border-t border-slate-200 pt-3 dark:border-white/10 flex flex-col gap-2">
              <a
                href="https://zalo.me/0945553908"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0873d1] py-3 text-xs font-bold text-white shadow hover:bg-[#1685e6]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Trò chuyện Zalo Kỹ sư: 0945 553 908</span>
              </a>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-50 dark:bg-sky-500/10 py-2.5 text-xs font-bold text-sky-600 dark:text-sky-400"
              >
                <span>Gửi mẫu tham khảo & Upload file</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}