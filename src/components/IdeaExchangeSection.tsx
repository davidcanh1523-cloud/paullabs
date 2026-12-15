'use client';

import { useState } from 'react';
import { IDEA_EXCHANGE_ITEMS } from '../data/labData';
import { IdeaItem } from '../types';
import {
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Code,
  Handshake,
  CheckCircle,
  Send,
  Lock,
  Tag,
  Boxes,
} from 'lucide-react';

export default function IdeaExchangeSection() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'pitch'>('marketplace');

  // Pitch Form State
  const [pitchName, setPitchName] = useState('');
  const [pitchContact, setPitchContact] = useState('');
  const [pitchCategory, setPitchCategory] = useState('E-Commerce & Bán lẻ');
  const [pitchType, setPitchType] = useState('Hợp tác đồng sáng lập (Co-dev)');
  const [pitchIdea, setPitchIdea] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePitchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitchContact) return;

    // Direct redirection or feedback
    const message = encodeURIComponent(
      `Chào Đức Cảnh, mình muốn trao đổi về ý tưởng dự án:\n- Người gửi: ${pitchName}\n- Liên hệ: ${pitchContact}\n- Lĩnh vực: ${pitchCategory}\n- Hình thức: ${pitchType}\n- Tóm tắt ý tưởng: ${pitchIdea}`
    );
    window.open(`https://zalo.me/0945553908?text=${message}`, '_blank');
    setIsSubmitted(true);
  };

  return (
    <section id="exchange" className="py-20 md:py-28 border-t border-white/5 bg-[#0a0f14] relative">
      <div className="section-shell">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="eyebrow mb-3">05 // SÀN TRAO ĐỔI Ý TƯỞNG & DỰ ÁN SỐ</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Mua bán mã nguồn hoàn chỉnh &{' '}
            <span className="text-[#18bff2]">Hợp tác phát triển ý tưởng mới.</span>
          </h2>
          <p className="mt-4 text-base text-[#91a0ac] sm:text-lg leading-relaxed">
            Paul Labs không chỉ gia công phần mềm theo yêu cầu. Đây là nơi bạn có thể sở hữu ngay các bộ source code MVP đã chạy thực tế để rút ngắn 6 tháng phát triển, hoặc gửi gắm ý tưởng kinh doanh để cùng chúng tôi hiện thực hóa.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-white/10 mb-10 gap-3">
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex items-center gap-2 pb-4 text-sm font-semibold transition border-b-2 ${
              activeTab === 'marketplace'
                ? 'border-[#18bff2] text-[#18bff2] font-bold'
                : 'border-transparent text-[#91a0ac] hover:text-white'
            }`}
          >
            <Boxes className="h-4 w-4" />
            <span>Mã Nguồn Đã Hoàn Thiện (Sẵn Sàng Bàn Giao)</span>
          </button>

          <button
            onClick={() => setActiveTab('pitch')}
            className={`flex items-center gap-2 pb-4 text-sm font-semibold transition border-b-2 ${
              activeTab === 'pitch'
                ? 'border-[#18bff2] text-[#18bff2] font-bold'
                : 'border-transparent text-[#91a0ac] hover:text-white'
            }`}
          >
            <Handshake className="h-4 w-4" />
            <span>Khu Vực Đề Xuất Ý Tưởng Hợp Tác</span>
          </button>
        </div>

        {/* Tab 1: Marketplace / Ready to transfer */}
        {activeTab === 'marketplace' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IDEA_EXCHANGE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="card-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition duration-300 hover:border-[#18bff2]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                      {item.stage}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#18bff2]">
                      {item.priceTag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-[#91a0ac] leading-relaxed mb-4">{item.description}</p>

                  <div className="space-y-2 text-xs border-t border-white/5 pt-4">
                    <div className="flex items-start gap-1.5">
                      <strong className="text-white shrink-0">Thị trường:</strong>
                      <span className="text-[#91a0ac]">{item.targetMarket}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <strong className="text-white shrink-0">Lợi ích:</strong>
                      <span className="text-[#91a0ac]">{item.monetization}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <strong className="text-white shrink-0">Hình thức:</strong>
                      <span className="text-[#18bff2] font-semibold">{item.transferType}</span>
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div className="mt-4 flex flex-wrap gap-1">
                    {item.techStack.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="rounded bg-[#0d1319] border border-white/5 px-2 py-0.5 font-mono text-[10px] text-[#91a0ac]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-xs text-amber-300 font-medium mb-3">
                    &bull; {item.highlight}
                  </div>
                  <a
                    href={`https://zalo.me/0945553908?text=${encodeURIComponent(
                      `Chào Đức Cảnh, mình quan tâm đến gói chuyển giao: ${item.title}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#151c23] border border-white/10 py-2.5 text-xs font-bold text-white hover:bg-[#18bff2] hover:text-[#071018] hover:border-[#18bff2] transition"
                  >
                    <span>Thương lượng chuyển nhượng →</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Pitch an Idea */}
        {activeTab === 'pitch' && (
          <div className="rounded-2xl border border-white/10 bg-[#12171c] p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold tracking-wide">
                  <Lock className="h-4 w-4" />
                  <span>CAM KẾT BẢO MẬT NDA 100%</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Bạn có ý tưởng kinh doanh? Chúng tôi có năng lực kỹ thuật.
                </h3>
                <p className="text-sm text-[#91a0ac] leading-relaxed">
                  Nếu bạn hiểu sâu về một thị trường ngách nhưng thiếu một Tech Lead đáng tin cậy để tạo ra sản phẩm hoàn chỉnh, hãy gửi bản phác thảo ý tưởng. Paul Labs sẵn sàng đánh giá tính khả thi và hợp tác triển khai với mô hình linh hoạt:
                </p>

                <ul className="space-y-2.5 text-xs text-[#b9c2ca]">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#18bff2]" />
                    <span>Hợp tác kỹ thuật chia sẻ doanh thu (Revenue Share)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#18bff2]" />
                    <span>Xây dựng MVP nhanh với chi phí hỗ trợ đặc biệt</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-[#18bff2]" />
                    <span>Ký thỏa thuận bảo mật ý tưởng (NDA) trước khi nhận tài liệu</span>
                  </li>
                </ul>

                <div className="rounded-xl border border-white/5 bg-[#0f151c] p-4 text-xs font-semibold text-[#91a0ac]">
                  &gt; PHẢN HỒI Ý TƯỞNG TRONG VÒNG 24 GIỜ LÀM VIỆC
                </div>
              </div>

              {/* Pitch Form */}
              <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#151c23] p-6">
                {isSubmitted ? (
                  <div className="text-center py-10 space-y-3">
                    <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto" />
                    <h4 className="text-lg font-bold text-white">Đã Gửi Đề Xuất Thành Công!</h4>
                    <p className="text-xs text-[#91a0ac] max-w-md mx-auto">
                      Đức Cảnh đã nhận được thông tin và sẽ liên hệ trực tiếp với bạn qua Zalo/Email trong thời gian sớm nhất.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-semibold text-[#18bff2] underline pt-3 block mx-auto"
                    >
                      Gửi thêm thông tin khác
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePitchSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white mb-1.5">
                          Tên của bạn hoặc Tên nhóm *
                        </label>
                        <input
                          type="text"
                          required
                          value={pitchName}
                          onChange={(e) => setPitchName(e.target.value)}
                          placeholder="Ví dụ: Hoàng Long"
                          className="w-full rounded-xl border border-white/10 bg-[#0d1319] px-3.5 py-2.5 text-xs text-white placeholder-[#64748b] focus:border-[#18bff2] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white mb-1.5">
                          Số điện thoại / Zalo *
                        </label>
                        <input
                          type="text"
                          required
                          value={pitchContact}
                          onChange={(e) => setPitchContact(e.target.value)}
                          placeholder="09xx xxx xxx"
                          className="w-full rounded-xl border border-white/10 bg-[#0d1319] px-3.5 py-2.5 text-xs text-white placeholder-[#64748b] focus:border-[#18bff2] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white mb-1.5">
                          Lĩnh vực ý tưởng
                        </label>
                        <select
                          value={pitchCategory}
                          onChange={(e) => setPitchCategory(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-[#0d1319] px-3.5 py-2.5 text-xs text-white focus:border-[#18bff2] focus:outline-none"
                        >
                          <option>E-Commerce & Bán lẻ</option>
                          <option>Công nghệ AI & Chatbot</option>
                          <option>Bất động sản & Tài chính</option>
                          <option>F&B & Dịch vụ nhà hàng</option>
                          <option>SaaS & Phần mềm doanh nghiệp</option>
                          <option>Khác</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-white mb-1.5">
                          Hình thức mong muốn
                        </label>
                        <select
                          value={pitchType}
                          onChange={(e) => setPitchType(e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-[#0d1319] px-3.5 py-2.5 text-xs text-white focus:border-[#18bff2] focus:outline-none"
                        >
                          <option>Hợp tác đồng sáng lập (Co-dev)</option>
                          <option>Gia công MVP trọn gói</option>
                          <option>Mua lại giải pháp có sẵn</option>
                          <option>Tư vấn công nghệ 1:1</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white mb-1.5">
                        Tóm tắt ý tưởng & mục tiêu của bạn
                      </label>
                      <textarea
                        rows={3}
                        value={pitchIdea}
                        onChange={(e) => setPitchIdea(e.target.value)}
                        placeholder="Mô tả ngắn gọn về sản phẩm, đối tượng khách hàng mục tiêu hoặc các tính năng chính cần xây dựng..."
                        className="w-full rounded-xl border border-white/10 bg-[#0d1319] px-3.5 py-2.5 text-xs text-white placeholder-[#64748b] focus:border-[#18bff2] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#18bff2] py-3 text-xs sm:text-sm font-bold text-[#071018] shadow-lg shadow-[#18bff2]/20 hover:bg-[#5bd5f8] transition active:scale-95"
                    >
                      <Send className="h-4 w-4" />
                      <span>Gửi Ý Tưởng Cho Đức Cảnh (Bảo mật 100%) →</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
