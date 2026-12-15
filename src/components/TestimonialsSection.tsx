'use client';

import { useApp } from '../context/AppContext';
import { Star } from 'lucide-react';

export default function TestimonialsSection() {
  const { language } = useApp();

  const reviews = [
    {
      id: '1',
      clientName: 'Anh Quốc Bảo',
      role: 'Founder',
      company: 'TechStore Vietnam',
      content:
        language === 'vi'
          ? 'Làm việc với Đức Cảnh rất nhanh gọn và sướng. Không cần qua nhân viên sales giải thích lằng nhằng. Cảnh nắm nghiệp vụ ngay từ buổi gọi đầu tiên, giao diện web chuẩn chỉnh dark/light mode thời thượng, chính sách cọc 10% khởi động rất an tâm và bàn giao chuẩn chỉ đúng hẹn.'
          : 'Working directly with Duc Canh was effortless. No sales fluff. He understood our multi-warehouse workflow right away and delivered a blazing-fast Next.js store with transparent 10% deposit milestones.',
      project: 'E-Commerce Platform & Online Checkout',
      rating: 5,
    },
    {
      id: '2',
      clientName: 'Chị Mai Lan',
      role: 'Giám đốc Vận hành',
      company: 'EcoLogistics Solutions',
      content:
        language === 'vi'
          ? 'Hệ thống n8n tự động hóa do Paul Labs dựng giúp công ty mình cắt giảm hẳn 2 bạn trực nhập liệu đơn hàng. Lead đổ về được bot phân loại và gửi qua Zalo nhóm ngay trong 3 giây. Rất đáng đồng tiền bát gạo.'
          : 'The n8n automation pipeline cut out 2 full-time manual data entry roles. Inbound leads are qualified by AI and pinged to our team Zalo in 3 seconds.',
      project: 'n8n Automation & AI Lead Classification',
      rating: 5,
    },
    {
      id: '3',
      clientName: 'David Nguyen',
      role: 'Co-founder',
      company: 'SaaS Startup Hub',
      content:
        language === 'vi'
          ? 'Mình mua bộ source code MVP quản lý kho từ Paul Labs để làm dự án cho đối tác nước ngoài. Code viết bằng Next.js và TypeScript cực kỳ sạch, cấu trúc chuẩn mực dễ mở rộng, bàn giao tài liệu kỹ lưỡng.'
          : 'We acquired a turnkey MVP codebase from Paul Labs. Code architecture is pristine, well-documented TypeScript, making our scaling effortless.',
      project: 'Fullstack Next.js Web App & Dashboard',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-28 relative">
      <div className="section-shell">
        <div className="max-w-3xl mb-14">
          <div className="text-xs sm:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3">
            {language === 'vi' ? '— PHẢN HỒI THỰC TẾ' : '— CLIENT TESTIMONIALS'}
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            {language === 'vi' ? (
              <>
                Đối tác nói gì về <span className="text-sky-500">Paul Labs</span>?
              </>
            ) : (
              <>
                What clients say about <span className="text-sky-500">Paul Labs</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            {language === 'vi'
              ? 'Sự tin cậy được xây dựng từ chất lượng mã nguồn thực tế và thái độ đồng hành trách nhiệm với từng dự án.'
              : 'Trust built from real-world engineering rigor and long-term partnership with business owners.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>

              <div className="border-t border-slate-100 dark:border-white/10 pt-4">
                <div className="text-base font-bold text-slate-900 dark:text-white">{review.clientName}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {review.role} &bull; <span className="text-sky-600 dark:text-sky-400 font-semibold">{review.company}</span>
                </div>
                <div className="mt-2 text-xs font-mono text-slate-400">
                  {language === 'vi' ? 'Dự án: ' : 'Project: '}
                  {review.project}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
