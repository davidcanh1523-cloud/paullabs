'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FloatingActions from '../../components/FloatingActions';
import TickerMarquee from '../../components/TickerMarquee';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  CreditCard,
  FileText,
  Lock,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Clock,
  Coins,
  ArrowRight,
  Phone,
} from 'lucide-react';
import Link from 'next/link';

export default function PolicyPage() {
  const { language } = useApp();
  const [activeTab, setActiveTab] = useState<'payment' | 'warranty' | 'terms' | 'privacy'>('payment');

  const tabs = [
    {
      id: 'payment' as const,
      icon: CreditCard,
      labelVi: 'Chính Sách Thanh Toán & Cọc 10%',
      labelEn: '10% Deposit & Payment Policy',
    },
    {
      id: 'warranty' as const,
      icon: ShieldCheck,
      labelVi: 'Chính Sách Bảo Hành 12 Tháng',
      labelEn: '12-Month Warranty Policy',
    },
    {
      id: 'terms' as const,
      icon: FileText,
      labelVi: 'Điều Khoản Dịch Vụ & Mã Nguồn',
      labelEn: 'Terms of Service & Code Ownership',
    },
    {
      id: 'privacy' as const,
      icon: Lock,
      labelVi: 'Chính Sách Bảo Mật (NĐ 13/2023)',
      labelEn: 'Privacy Policy (Decree 13)',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f16] text-slate-900 dark:text-[#f1f5f9] transition-colors">
      <Navbar />

      <section className="py-12 md:py-20 pt-28 md:pt-36">
        <div className="section-shell">
          {/* Header */}
          <div className="max-w-4xl mb-10">
            <div className="text-xs md:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
              <span>{language === 'vi' ? '— PHÁP LÝ & CAM KẾT CHẤT LƯỢNG' : '— LEGAL & QUALITY COMMITMENTS'}</span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
                {language === 'vi' ? 'Tuân Thủ Pháp Luật Việt Nam' : 'Compliant with Vietnamese Law'}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {language === 'vi'
                ? 'Điều khoản dịch vụ & Chính sách minh bạch'
                : 'Terms of Service & Transparent Policies'}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {language === 'vi'
                ? 'Paul Labs cam kết bảo vệ quyền lợi tối đa của khách hàng với chính sách cọc chỉ 10% khởi động, bàn giao 100% full source code không ràng buộc và bảo hành bao trọn gói 12 tháng.'
                : 'Paul Labs protects client interests with an industry-disrupting 10% kickoff deposit, 100% unencrypted source code ownership (no lock-in), and 12-month comprehensive warranty coverage.'}
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-10 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121923] shadow-md">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 px-3 text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{language === 'vi' ? tab.labelVi : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="card-surface rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-slate-200 dark:border-white/10">
            {/* 1. PAYMENT POLICY */}
            {activeTab === 'payment' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                <div className="border-b border-slate-200 dark:border-white/10 pb-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-3">
                    <Coins className="h-4 w-4" />
                    <span>{language === 'vi' ? 'CHÍNH SÁCH THANH TOÁN ĐỘC QUYỀN' : 'EXCLUSIVE PAYMENT POLICY'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {language === 'vi'
                      ? 'Chỉ cọc trước 10% để bắt đầu — Xóa bỏ 100% rủi ro tài chính'
                      : 'Only 10% Deposit Upfront — Zero Financial Risk'}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'vi'
                      ? 'Các agency truyền thống thường ép khách hàng đặt cọc 30% đến 50% ngay từ đầu, tạo áp lực lớn cho khách hàng. Tại Paul Labs, chúng tôi tự tin vào chất lượng sản phẩm và đặt sự an tâm của bạn lên hàng đầu: Bạn chỉ cần cọc 10% để bắt đầu triển khai.'
                      : 'Traditional agencies force clients into 30% - 50% upfront deposits before delivering a single screen. At Paul Labs, engineering excellence comes with complete peace of mind: only 10% is needed to initiate your build.'}
                  </p>
                </div>

                {/* 3 Payment Milestones */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                    {language === 'vi' ? 'Quy Trình 3 Mốc Thanh Toán Minh Bạch:' : '3 Transparent Payment Milestones:'}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-2xl border border-sky-500/30 bg-sky-50/50 dark:bg-sky-500/5 p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-black text-sky-500">10%</span>
                        <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-500/20 px-2 py-0.5 rounded">
                          MỐC 1: KHỞI ĐỘNG
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Ký Thỏa Thuận & Thiết Kế UI/UX' : 'Agreement & UI/UX Prototype'}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {language === 'vi'
                          ? 'Xác nhận yêu cầu tính năng, lên kiến trúc kỹ thuật và thiết kế bản mẫu UI/UX độc quyền theo nhận diện thương hiệu của bạn. Chỉnh sửa tới khi hài lòng 100%.'
                          : 'Requirements specification, engineering roadmap, and bespoke Figma UI/UX prototyping aligned with brand identity.'}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/5 p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-black text-emerald-600 dark:text-emerald-400">40%</span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded">
                          MỐC 2: NGHIỆM THU DEMO
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Kiểm Thử Bản Demo Thực Tế' : 'Functional Live Demo Acceptance'}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {language === 'vi'
                          ? 'Lập trình hoàn chỉnh hệ thống. Bạn trực tiếp thao tác, tạo đơn hàng, thử nghiệm các tính năng trên server test thực tế. Nghiệm thu hài lòng mới thanh toán mốc 40%.'
                          : 'Full frontend & backend developed. You test drive all features on a live staging server. Pay 40% only when thoroughly satisfied.'}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-500/5 p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xl font-black text-indigo-500">50%</span>
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-500/20 px-2 py-0.5 rounded">
                          MỐC 3: BÀN GIAO TOÀN DIỆN
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Bàn Giao Full Source Code & Server' : '100% Source Code & Production'}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {language === 'vi'
                          ? 'Gắn domain .com, kích hoạt Cloud Server chính thức, bàn giao 100% Full Source Code (No Lock-in), hướng dẫn quản trị và kích hoạt gói bảo hành 12 tháng.'
                          : 'Official domain routing, cloud production live deployment, 100% unencrypted code handover, and 12-month warranty activation.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Refund & Payment Method */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-5 space-y-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>{language === 'vi' ? 'Cam Kết Hoàn Cọc 100%' : '100% Deposit Refund Guarantee'}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {language === 'vi'
                        ? 'Nếu trong giai đoạn prototype ban đầu, Paul Labs không đáp ứng đúng tiến độ cam kết hoặc bạn cảm thấy không phù hợp với định hướng thiết kế, Paul Labs hoàn lại 100% số tiền cọc trong vòng 24 giờ làm việc không trừ bất kỳ chi phí nào.'
                        : 'If during the initial prototyping stage we fail on agreed deadlines or design direction, your 10% deposit is 100% refunded within 24 business hours.'}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-5 space-y-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-sky-500" />
                      <span>{language === 'vi' ? 'Phương Thức Thanh Toán Hợp Pháp' : 'Verified Banking Channels'}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {language === 'vi'
                        ? 'Thanh toán qua chuyển khoản ngân hàng chính thức của Paul Labs, có hợp đồng điện tử / biên nhận rõ ràng. Khách hàng doanh nghiệp có thể yêu cầu xuất hóa đơn theo đúng quy định hiện hành.'
                        : 'Transactions are processed via official verified bank accounts with electronic contracts and service agreements.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. WARRANTY POLICY */}
            {activeTab === 'warranty' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                <div className="border-b border-slate-200 dark:border-white/10 pb-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{language === 'vi' ? 'CHÍNH SÁCH BẢO HÀNH KỸ THUẬT' : 'TECHNICAL WARRANTY POLICY'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {language === 'vi'
                      ? 'Bảo hành trọn gói 12 tháng — Hỗ trợ kỹ thuật 24/7'
                      : '12-Month Comprehensive Warranty — 24/7 Support'}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'vi'
                      ? 'Mọi sản phẩm do Paul Labs xây dựng (website, web app, hệ thống tự động hóa n8n) đều đi kèm gói bảo hành 12 tháng bao trọn, đảm bảo hệ thống vận hành liên tục và ổn định tuyệt đối.'
                      : 'Every deployment engineered by Paul Labs is protected under a 12-month full coverage warranty, guaranteeing uninterrupted system uptime and rock-solid reliability.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      <span>{language === 'vi' ? 'Phạm vi bảo hành miễn phí 100%:' : 'Free Warranty Coverage:'}</span>
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <li className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>Khắc phục 100% các lỗi kỹ thuật (bugs) phát sinh trong mã nguồn trong suốt 12 tháng.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>Bảo trì hệ thống máy chủ Cloud Server, cập nhật bản vá bảo mật định kỳ.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>Cấu hình tự động sao lưu dữ liệu (Automated Backup) định kỳ hàng tuần.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>Hỗ trợ khôi phục dữ liệu nhanh chóng khi có sự cố vận hành từ phía người dùng.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Clock className="h-5 w-5 text-sky-500" />
                      <span>{language === 'vi' ? 'Cam kết thời gian phản hồi (SLA):' : 'SLA Response Times:'}</span>
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span><strong>Dưới 30 phút:</strong> Phản hồi yêu cầu kỹ thuật trong giờ làm việc qua Zalo / Hotline.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span><strong>Hỗ trợ khẩn cấp 24/7:</strong> Trực tiếp xử lý ngay lập tức nếu website hoặc server gặp sự cố ngừng hoạt động (downtime).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span>Làm việc trực tiếp với Kỹ sư Trưởng (Đức Cảnh), không thông qua nhân viên chăm sóc khách hàng gián tiếp.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* 3. TERMS OF SERVICE */}
            {activeTab === 'terms' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                <div className="border-b border-slate-200 dark:border-white/10 pb-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-3">
                    <FileText className="h-4 w-4" />
                    <span>{language === 'vi' ? 'ĐIỀU KHOẢN DỊCH VỤ' : 'TERMS OF SERVICE'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {language === 'vi'
                      ? 'Sở hữu 100% mã nguồn (No Lock-in) — Minh bạch pháp lý'
                      : '100% Source Code Ownership — Zero Vendor Lock-in'}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'vi'
                      ? 'Điều khoản dịch vụ quy định rõ ràng quyền hạn, trách nhiệm và quyền sở hữu tài sản kỹ thuật số giữa Paul Labs và Khách hàng.'
                      : 'Transparent operational terms establishing intellectual property ownership, source code transfer, and bilateral responsibilities.'}
                  </p>
                </div>

                <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      1. Quyền sở hữu trí tuệ & Mã nguồn (Source Code Handover)
                    </h4>
                    <p>
                      Sau khi hoàn tất thanh toán theo các mốc hợp đồng, <strong>Khách hàng là chủ sở hữu duy nhất và vĩnh viễn</strong> của toàn bộ mã nguồn lập trình, cơ sở dữ liệu và bản thiết kế giao diện (Figma). Paul Labs cam kết:
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>Không mã hóa mã nguồn (unencrypted source code).</li>
                      <li>Không cài cắm cổng sau (backdoors) hay mã theo dõi độc quyền.</li>
                      <li>Không thu phí thuê mã nguồn hay phí bản quyền định kỳ hàng tháng (No Vendor Lock-in).</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      2. Thỏa thuận bảo mật thông tin & Ý tưởng (NDA)
                    </h4>
                    <p>
                      Paul Labs cam kết bảo mật tuyệt đối 100% ý tưởng kinh doanh, cấu trúc sản phẩm, tệp khách hàng và dữ liệu vận hành nội bộ của bạn. Mọi thông tin trao đổi trong suốt quá trình khảo sát và phát triển đều được coi là bí mật thương mại được bảo hộ theo quy định pháp luật.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      3. Trách nhiệm của hai bên
                    </h4>
                    <p>
                      <strong>Paul Labs:</strong> Đảm bảo tiến độ thực hiện đúng hẹn, bàn giao hệ thống đạt chuẩn bảo mật, hướng dẫn đào tạo nhân sự của khách hàng làm chủ hệ thống.
                      <br />
                      <strong>Khách hàng:</strong> Cung cấp thông tin nghiệp vụ và nội dung cần thiết theo tiến độ; không sử dụng hệ thống vào các hoạt động vi phạm pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 4. PRIVACY POLICY */}
            {activeTab === 'privacy' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                <div className="border-b border-slate-200 dark:border-white/10 pb-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-3">
                    <Lock className="h-4 w-4" />
                    <span>{language === 'vi' ? 'BẢO VỆ DỮ LIỆU CÁ NHÂN' : 'DATA PRIVACY COMPLIANCE'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {language === 'vi'
                      ? 'Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân'
                      : 'Compliant with Decree 13/2023/ND-CP on Personal Data Protection'}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {language === 'vi'
                      ? 'Paul Labs tuân thủ đầy đủ các quy định của Luật An ninh mạng Việt Nam và Nghị định số 13/2023/NĐ-CP của Chính phủ trong việc thu thập, lưu trữ và bảo vệ dữ liệu cá nhân của người dùng.'
                      : 'Paul Labs strictly complies with Vietnamese Cybersecurity Laws and Decree 13/2023/ND-CP concerning the collection, storage, and processing of personal data.'}
                  </p>
                </div>

                <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      1. Dữ liệu thu thập & Mục đích sử dụng
                    </h4>
                    <p>
                      Chúng tôi chỉ thu thập thông tin khi bạn tự nguyện cung cấp qua các biểu mẫu trên website (Họ và tên, Số điện thoại / Zalo, Email, ghi chú yêu cầu dự án).
                      <br />
                      Mục đích thu thập: Để liên hệ tư vấn kỹ thuật, tính toán báo giá chi tiết, gửi hợp đồng dịch vụ và hỗ trợ kỹ thuật trong thời gian vận hành.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      2. Cam kết không chia sẻ dữ liệu cho bên thứ ba
                    </h4>
                    <p>
                      Paul Labs <strong>tuyệt đối không bán, trao đổi, cho thuê hoặc cung cấp dữ liệu cá nhân của bạn</strong> cho bất kỳ bên thứ ba nào vì mục đích quảng cáo hay thương mại. Dữ liệu chỉ được tiếp cận trực tiếp bởi Kỹ sư Trưởng phụ trách dự án.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                      3. Quyền của chủ thể dữ liệu
                    </h4>
                    <p>
                      Theo quy định tại Nghị định 13/2023/NĐ-CP, bạn có toàn quyền yêu cầu Paul Labs trích xuất, chỉnh sửa hoặc xóa hoàn toàn thông tin cá nhân của mình khỏi cơ sở dữ liệu bất kỳ lúc nào bằng cách gửi yêu cầu qua Hotline hoặc Zalo 0945 553 908.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ALL-INCLUSIVE DISCLAIMER CALLOUT (MANDATORY BOTTOM NOTICE) */}
          <div className="mt-12 rounded-3xl border border-sky-500/30 bg-gradient-to-r from-sky-500/10 via-sky-500/5 to-transparent p-6 sm:p-8 dark:border-sky-500/30 dark:bg-sky-500/10 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left shadow-lg">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/30">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                {language === 'vi' ? 'THÔNG BÁO BẮT BUỘC TỪ BAN ĐIỀU HÀNH PAUL LABS' : 'MANDATORY PRICING NOTICE'}
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                {language === 'vi' ? (
                  <>
                    Tất cả chi phí niêm yết trên website Paul Labs là chi phí <strong>TRỌN GÓI</strong> (đã bao gồm Tên miền quốc tế .com + Cloud Server 1 năm + Bảo hành 12 tháng), cam kết không phát sinh bất kỳ khoản phí ẩn nào trong suốt quá trình triển khai.
                  </>
                ) : (
                  <>
                    All prices listed on the Paul Labs website are <strong>ALL-INCLUSIVE</strong> (includes international .com domain + 1-year Cloud Server + 12-month warranty), strictly zero hidden costs during implementation.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Direct CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121923] p-6 shadow-md">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'vi' ? 'Bạn có câu hỏi cần giải đáp về hợp đồng & thanh toán?' : 'Have questions about contracts or payment?'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {language === 'vi'
                  ? 'Trao đổi trực tiếp 1:1 với Kỹ sư Trưởng (Đức Cảnh) qua Hotline hoặc Zalo 24/7.'
                  : 'Speak directly with Lead Engineer Duc Canh via Hotline or Zalo 24/7.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://zalo.me/0945553908"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0873d1] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow hover:bg-[#1685e6] transition"
              >
                <span>Nhắn Zalo: 0945 553 908</span>
              </a>

              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow hover:bg-sky-400 transition"
              >
                <span>{language === 'vi' ? 'Xem Bảng Giá 6 Gói →' : 'View Pricing →'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TickerMarquee />
      <Footer />
      <FloatingActions onOpenQuote={() => (window.location.href = '/quote')} />
    </main>
  );
}