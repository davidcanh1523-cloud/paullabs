'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const { language } = useApp();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q:
        language === 'vi'
          ? 'Paul Labs khác biệt gì so với các công ty thiết kế website thông thường?'
          : 'How is Paul Labs different from traditional digital agencies?',
      a:
        language === 'vi'
          ? 'Tại Paul Labs, bạn làm việc trực tiếp 1:1 với Kỹ sư Trưởng (Đức Cảnh). Chúng tôi ứng dụng quy trình công nghệ kết hợp Fullstack chuẩn mực & AI Agent chuyên sâu, chính sách chỉ cọc 10% khởi động, bảo mật tuyệt đối và chi phí rẻ hơn 40% thị trường.'
          : 'At Paul Labs, you collaborate directly with Lead Engineer Duc Canh. We combine rigorous fullstack engineering with state-of-the-art AI workflows, an industry-first 10% deposit kickoff, and 40% lower costs than legacy agencies.',
    },
    {
      q:
        language === 'vi'
          ? 'Sau khi hoàn thành, tôi có được sở hữu toàn bộ mã nguồn không?'
          : 'Do I own 100% of the source code and database?',
      a:
        language === 'vi'
          ? 'Có, 100%. Toàn bộ mã nguồn trên GitHub/GitLab, cấu trúc cơ sở dữ liệu và bản thiết kế Figma thuộc sở hữu vĩnh viễn của bạn. Paul Labs không thu phí thuê nền tảng hàng tháng.'
          : 'Yes, 100%. Complete source code repositories, database schemas, and Figma prototypes are transferred to your ownership permanently. No recurring platform lock-in fees.',
    },
    {
      q:
        language === 'vi'
          ? 'Chính sách bảo hành và hỗ trợ sau triển khai ra sao?'
          : 'What is the post-launch warranty and maintenance policy?',
      a:
        language === 'vi'
          ? 'Mọi sản phẩm do Paul Labs xây dựng đều được bảo hành kỹ thuật trọn đời đối với các lỗi phát sinh từ mã nguồn. Đồng thời hỗ trợ kỹ thuật trực tiếp qua Zalo / Hotline 24/7 trong suốt quá trình vận hành.'
          : 'Every system delivered includes a lifetime warranty against code defects, along with direct hotline and Zalo messaging support 24/7.',
    },
    {
      q:
        language === 'vi'
          ? 'Tôi có thể mua lại các bộ sản phẩm Demo có sẵn để triển khai luôn không?'
          : 'Can I acquire a ready-made demo and launch immediately?',
      a:
        language === 'vi'
          ? 'Hoàn toàn được. Các sản phẩm tại mục "Sản phẩm demo" đã hoàn thiện 100% tính năng. Bạn có thể mua lại mã nguồn nguyên bản hoặc yêu cầu tùy biến nhận diện thương hiệu của bạn chỉ trong 24 - 48 giờ.'
          : 'Absolutely. All showcase demos are fully built and battle-tested. You can acquire the turnkey codebase or have us customize the branding within 24 to 48 hours.',
    },
  ];

  return (
    <section className="py-20 md:py-28 relative">
      <div className="section-shell">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-xs sm:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3">
              {language === 'vi' ? '— CÂU HỎI THƯỜNG GẶP' : '— FREQUENTLY ASKED QUESTIONS'}
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {language === 'vi' ? 'Giải đáp thắc mắc về kỹ thuật & hợp tác' : 'Technical & Collaboration FAQ'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {language === 'vi'
                ? 'Mọi thông tin về bản quyền mã nguồn, bảo hành và thanh toán đều được công khai minh bạch.'
                : 'Clear and transparent policies regarding source code ownership and warranties.'}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`card-surface rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-sky-500/50 shadow-md ring-1 ring-sky-500/20' : ''
                  }`}
                >
                  <button
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between p-5 sm:p-6 text-left transition"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-sky-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
