'use client';

import { useApp } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export default function WorkflowSection() {
  const { language } = useApp();

  const steps = [
    {
      step: '01',
      title: language === 'vi' ? 'Tiếp Nhận & Cọc 10% Khởi Động' : 'Discovery & 10% Deposit Kickoff',
      badge: language === 'vi' ? 'CỌC 10%' : '10% DEPOSIT',
      desc:
        language === 'vi'
          ? 'Trao đổi trực tiếp 1:1 với Kỹ sư Trưởng (Đức Cảnh). Thống nhất phạm vi công việc và chỉ cần cọc 10% để bắt đầu dự án mà không phải lo rủi ro tài chính.'
          : 'Direct 1:1 consultation with Lead Engineer (Duc Canh). Scope is locked and only a 10% deposit is required to kick off with zero financial risk.',
    },
    {
      step: '02',
      title: language === 'vi' ? 'Thiết Kế Giao Diện UI/UX Bản Quyền' : 'Bespoke UI/UX Prototyping',
      badge: language === 'vi' ? 'THIẾT KẾ' : 'PROTOTYPE',
      desc:
        language === 'vi'
          ? 'Lên layout trực quan, tối ưu trải nghiệm người dùng theo đúng nhận diện thương hiệu của bạn. Chỉnh sửa tới khi bạn ưng ý 100%.'
          : 'Tailor-made visual layouts engineered for high conversion and brand fidelity. Revised until you are 100% satisfied.',
    },
    {
      step: '03',
      title: language === 'vi' ? 'Lập Trình & Nghiệm Thu Demo (40%)' : 'Engineering & Live Demo Approval (40%)',
      badge: language === 'vi' ? 'DEMO THỰC TẾ' : 'LIVE DEMO',
      desc:
        language === 'vi'
          ? 'Lập trình hệ thống hoàn chỉnh. Khách hàng trực tiếp thao tác trên bản demo chạy thực tế. Nghiệm thu hài lòng mới thanh toán mốc 40% tiếp theo.'
          : 'Full development executed. You test drive a fully functional live demo on a staging server. Pay the next 40% only when approved.',
    },
    {
      step: '04',
      title: language === 'vi' ? 'Bàn Giao 100% Source Code (50%)' : '100% Code Handover & 12M Warranty (50%)',
      badge: language === 'vi' ? 'BÀN GIAO & BẢO HÀNH' : 'HANDOVER & WARRANTY',
      desc:
        language === 'vi'
          ? 'Triển khai lên server chính thức, gắn domain .com, bàn giao 100% Full Source Code (No Lock-in), thanh toán 50% còn lại và kích hoạt bảo hành 12 tháng.'
          : 'Production launch, custom .com domain mapping, 100% full source code handover (No Lock-in), final 50% payment, and 12-month warranty activation.',
    },
  ];

  return (
    <section id="workflow" className="py-20 md:py-28 relative">
      <div className="section-shell">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs sm:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3">
            {language === 'vi' ? '— QUY TRÌNH KỸ THUẬT CHUẨN CHỈNH' : '— ENGINEERING METHODOLOGY'}
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
            {language === 'vi' ? (
              <>
                Từ ý tưởng đến lúc bàn giao,{' '}
                <span className="text-sky-500">minh bạch trong từng giai đoạn.</span>
              </>
            ) : (
              <>
                From concept to deployment,{' '}
                <span className="text-sky-500">transparent at every phase.</span>
              </>
            )}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            {language === 'vi'
              ? 'Không làm việc mập mờ, không trễ hẹn. Mỗi dự án đều có kế hoạch phân bổ thời gian cụ thể và được cập nhật tiến độ liên tục.'
              : 'Zero guesswork or delayed launches. Every milestone is tracked transparently with direct engineering communication.'}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="card-surface relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl font-black text-sky-500">
                    {item.step}
                  </span>
                  <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 px-2.5 py-1 rounded-full uppercase">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="h-4 w-4" />
                <span>{language === 'vi' ? 'Nghiệm thu từng bước' : 'Milestone Verification'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
