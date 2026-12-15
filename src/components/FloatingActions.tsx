'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, Phone, ArrowUp, X, Sparkles, Calculator } from 'lucide-react';
import Link from 'next/link';

interface FloatingActionsProps {
  onOpenQuote?: () => void;
}

export default function FloatingActions({ onOpenQuote }: FloatingActionsProps) {
  const { language } = useApp();
  const [open, setOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3">
      {/* Quick Menu Popup */}
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#121923]/95 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-3">
            <span className="text-xs font-bold uppercase text-slate-900 dark:text-white tracking-wider">
              {language === 'vi' ? 'KẾT NỐI VỚI ĐỨC CẢNH' : 'DIRECT ENGINEERING CHAT'}
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
            {language === 'vi'
              ? 'Tư vấn trực tiếp 1:1 về kiến trúc website, web app hoặc tự động hóa n8n.'
              : 'Direct 1:1 consult on web architecture, app development, or n8n.'}
          </p>

          <div className="space-y-2">
            <a
              href="https://zalo.me/0945553908"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#0873d1] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1685e6] transition shadow"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[10px] font-black text-[#0873d1]">
                Z
              </span>
              <span>Zalo: 0945 553 908 (Đức Cảnh)</span>
            </a>

            <a
              href="https://facebook.com/duccanh.paul"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#1877F2] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#166fe5] transition shadow"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[10px] font-black text-[#1877F2]">
                f
              </span>
              <span>Facebook: Đức Cảnh (Paul)</span>
            </a>

            <a
              href="https://linkedin.com/in/nguyenduccanh-paul"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#0A66C2] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#095196] transition shadow"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded bg-white text-[10px] font-black text-[#0A66C2]">
                in
              </span>
              <span>LinkedIn: Nguyễn Đức Cảnh</span>
            </a>

            <a
              href="tel:+84945553908"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#0c1219] dark:text-white dark:hover:border-sky-400 transition"
            >
              <Phone className="h-4 w-4 text-sky-500" />
              <span>{language === 'vi' ? 'Gọi hotline: 0945 553 908' : 'Call Lead: 0945 553 908'}</span>
            </a>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-400 transition shadow"
            >
              <Calculator className="h-4 w-4" />
              <span>{language === 'vi' ? 'Gửi mẫu & Báo giá 0đ' : 'Submit Sample & Free Quote'}</span>
            </Link>
          </div>
        </div>
      )}

      {/* Floating Buttons Bar */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={scrollToTop}
          aria-label="Lên đầu trang"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xl transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400"
        >
          <ArrowUp className="h-5 w-5" />
        </button>

        <a
          href="tel:+84945553908"
          aria-label="Gọi điện cho Đức Cảnh"
          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xl transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-white/10 dark:bg-[#121923] dark:text-white dark:hover:border-sky-400"
        >
          <Phone className="h-5 w-5 text-sky-500" />
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Mở liên hệ nhanh"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/35 transition hover:scale-105 active:scale-95"
        >
          {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-5 w-5" />}
        </button>
      </div>
    </aside>
  );
}
