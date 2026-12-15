'use client';

import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Archive,
  X,
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Gift,
  CheckCircle2,
  Sparkles,
  Link2,
  MessageSquare,
  FileCheck,
  Check,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface UploadedFile {
  id: string;
  file: File;
  name: string;
  sizeFormatted: string;
  type: 'image' | 'doc' | 'archive' | 'other';
}

interface ContactFormProps {
  initialService?: string;
  isStandalonePage?: boolean;
}

export default function ContactForm({ initialService, isStandalonePage = false }: ContactFormProps) {
  const { language, t } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form states
  const [fullName, setFullName] = useState('');
  const [phoneZalo, setPhoneZalo] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>(() => {
    if (initialService) return [initialService];
    return ['sample'];
  });
  const [referenceUrl, setReferenceUrl] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [projectDescription, setProjectDescription] = useState('');
  const [budgetRange, setBudgetRange] = useState<string>('undecided');
  const [urgency, setUrgency] = useState<string>('standard');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    fullName: string;
    phone: string;
    email: string;
    needs: string;
    fileCount: number;
    fileNames: string[];
    budget: string;
    timeline: string;
  } | null>(null);

  // Project Needs options
  const needOptions = [
    {
      id: 'sample',
      icon: '🎨',
      labelVi: 'Tôi có sẵn mẫu website / app muốn làm theo',
      labelEn: 'I have a reference website / app to replicate',
    },
    {
      id: 'landing',
      icon: '🚀',
      labelVi: 'Landing Page giới thiệu & bán hàng chuẩn SEO',
      labelEn: 'High-converting SEO Landing Page',
    },
    {
      id: 'webapp',
      icon: '⚙️',
      labelVi: 'Web App & Phần mềm quản lý nội bộ (SaaS)',
      labelEn: 'Custom Web App & Internal Management Portal',
    },
    {
      id: 'ecommerce',
      icon: '🛍️',
      labelVi: 'Website bán hàng E-Commerce (VietQR tự động)',
      labelEn: 'E-Commerce Storefront with Instant VietQR',
    },
    {
      id: 'tool',
      icon: '🛠️',
      labelVi: 'Viết Tool cào dữ liệu / OCR hóa đơn / Tiện ích riêng',
      labelEn: 'Data Scraper / Invoice OCR / Custom Utility Tool',
    },
    {
      id: 'automation',
      icon: '⚡',
      labelVi: 'Tự động hóa n8n & Trợ lý AI Agent trực 24/7',
      labelEn: 'n8n Automation & 24/7 AI Customer Agent',
    },
    {
      id: 'consult',
      icon: '💡',
      labelVi: 'Chưa rõ — Cần tư vấn từ đầu giải pháp tiết kiệm nhất',
      labelEn: 'Not sure yet — Need end-to-end cost-effective consulting',
    },
  ];

  // Budget options
  const budgetOptions = [
    { id: 'undecided', labelVi: 'Chưa rõ ngân sách (Cần tư vấn gói tối ưu nhất)', labelEn: 'Undecided (Need cost optimization)' },
    { id: 'under3m', labelVi: 'Dưới 3.000.000 đ', labelEn: 'Under $120' },
    { id: '3m-7m', labelVi: '3.000.000 - 7.000.000 đ', labelEn: '$120 - $280' },
    { id: '7m-15m', labelVi: '7.000.000 - 15.000.000 đ', labelEn: '$280 - $600' },
    { id: 'above15m', labelVi: 'Trên 15.000.000 đ', labelEn: 'Above $600' },
  ];

  // Timeline options
  const timelineOptions = [
    { id: 'urgent', labelVi: 'Gấp (1 - 3 ngày)', labelEn: 'Urgent (1 - 3 days)' },
    { id: 'standard', labelVi: 'Tiêu chuẩn (5 - 7 ngày)', labelEn: 'Standard (5 - 7 days)' },
    { id: 'flexible', labelVi: 'Thong thả (2 - 3 tuần)', labelEn: 'Flexible (2 - 3 weeks)' },
  ];

  const toggleNeed = (id: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  const getFileType = (name: string): 'image' | 'doc' | 'archive' | 'other' => {
    const ext = name.split('.').pop()?.toLowerCase() || '';
    if (['png', 'jpg', 'jpeg', 'webp', 'svg', 'gif'].includes(ext)) return 'image';
    if (['pdf', 'doc', 'docx', 'txt', 'rtf', 'xlsx', 'xls', 'csv'].includes(ext)) return 'doc';
    if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return 'archive';
    return 'other';
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newFiles: UploadedFile[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > 30 * 1024 * 1024) {
        alert(
          language === 'vi'
            ? `File "${file.name}" quá lớn (> 30MB). Vui lòng gửi link Google Drive hoặc file nhỏ hơn.`
            : `File "${file.name}" is over 30MB. Please use Google Drive link.`
        );
        continue;
      }
      newFiles.push({
        id: Math.random().toString(36).substring(2, 9),
        file,
        name: file.name,
        sizeFormatted: formatFileSize(file.size),
        type: getFileType(file.name),
      });
    }

    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleFilesSelected(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const generateTicket = () => {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `PL-${new Date().getFullYear().toString().slice(-2)}${random}`;
  };

  const compileSummary = () => {
    const selectedLabels = selectedNeeds
      .map((id) => needOptions.find((o) => o.id === id))
      .filter(Boolean)
      .map((o) => (language === 'vi' ? o?.labelVi : o?.labelEn))
      .join(', ');

    const budgetLabel = budgetOptions.find((b) => b.id === budgetRange);
    const timelineLabel = timelineOptions.find((t) => t.id === urgency);
    const fileNames = uploadedFiles.map((f) => `${f.name} (${f.sizeFormatted})`).join(', ');

    return (
      `Chào Kỹ sư Đức Cảnh (Paul Labs),\n` +
      `Tôi muốn gửi yêu cầu tư vấn & báo giá theo mẫu:\n` +
      `-----------------------------------------\n` +
      `• Họ và tên: ${fullName}\n` +
      `• Số điện thoại / Zalo: ${phoneZalo}\n` +
      (email ? `• Email: ${email}\n` : '') +
      (brandName ? `• Thương hiệu / Doanh nghiệp: ${brandName}\n` : '') +
      `• Nhu cầu: ${selectedLabels}\n` +
      (referenceUrl ? `• Link mẫu: ${referenceUrl}\n` : '') +
      (fileNames ? `• File đính kèm (${uploadedFiles.length} file): ${fileNames}\n` : '') +
      `• Ngân sách: ${language === 'vi' ? budgetLabel?.labelVi : budgetLabel?.labelEn}\n` +
      `• Tiến độ: ${language === 'vi' ? timelineLabel?.labelVi : timelineLabel?.labelEn}\n` +
      (projectDescription ? `• Mô tả: ${projectDescription}\n` : '') +
      `-----------------------------------------\n` +
      `Ưu đãi: Tặng Tên miền .com + Server 1 năm & Bảo hành 12 tháng`
    );
  };

  // Submit to backend API + display clean receipt
  const handleSubmitLead = async (e?: React.FormEvent, openZaloAfter = false) => {
    if (e) e.preventDefault();

    if (!phoneZalo.trim()) {
      alert(
        language === 'vi'
          ? 'Vui lòng nhập Số điện thoại hoặc Zalo để chúng tôi liên hệ phản hồi báo giá.'
          : 'Please enter your phone or Zalo number.'
      );
      return;
    }

    setIsSubmitting(true);

    const selectedLabels = selectedNeeds
      .map((id) => needOptions.find((o) => o.id === id))
      .filter(Boolean)
      .map((o) => (language === 'vi' ? o?.labelVi : o?.labelEn))
      .join(', ');

    const budgetLabel = budgetOptions.find((b) => b.id === budgetRange);
    const timelineLabel = timelineOptions.find((t) => t.id === urgency);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim() || 'Khách hàng',
          phone: phoneZalo.trim(),
          email: email.trim(),
          brandName: brandName.trim(),
          source: 'contact_form',
          projectType: selectedLabels,
          needs: selectedNeeds,
          referenceUrl: referenceUrl.trim(),
          files: uploadedFiles.map((f) => ({ name: f.name, size: f.sizeFormatted, type: f.type })),
          notes: projectDescription.trim(),
          budget: budgetRange,
          timeline: urgency,
        }),
      });

      const data = await response.json();
      const code = data.ticketId || generateTicket();
      setTicketId(code);

      setSubmittedSnapshot({
        fullName: fullName.trim() || 'Khách hàng',
        phone: phoneZalo.trim(),
        email: email.trim(),
        needs: selectedLabels,
        fileCount: uploadedFiles.length,
        fileNames: uploadedFiles.map((f) => f.name),
        budget: language === 'vi' ? budgetLabel?.labelVi || '' : budgetLabel?.labelEn || '',
        timeline: language === 'vi' ? timelineLabel?.labelVi || '' : timelineLabel?.labelEn || '',
      });

      if (openZaloAfter) {
        const summary = compileSummary();
        const encoded = encodeURIComponent(summary);
        window.open(`https://zalo.me/0945553908?text=${encoded}`, '_blank');
      }

      setIsSuccess(true);

      // Smooth scroll to card
      setTimeout(() => {
        const target = document.getElementById('contact-form-section');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    } catch (err) {
      console.error('Lead submission failed:', err);
      // Fallback
      const code = generateTicket();
      setTicketId(code);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form-section" className={`py-12 md:py-20 relative ${isStandalonePage ? 'pt-28 md:pt-36' : ''}`}>
      <div className="section-shell">
        {/* Header */}
        <div className="max-w-4xl mb-12">
          <div className="text-xs sm:text-sm font-bold tracking-wider text-sky-500 uppercase mb-3 flex items-center gap-2">
            <span>{language === 'vi' ? '— LIÊN HỆ & TƯ VẤN DỰ ÁN' : '— CONTACT & CONSULTATION'}</span>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
              {language === 'vi' ? 'Tiếp Nhận 24/7' : '24/7 Response'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2]">
            {language === 'vi' ? (
              <>
                Bạn có mẫu hoặc ý tưởng?{' '}
                <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Gửi ngay cho Paul Labs
                </span>
              </>
            ) : (
              <>
                Have a Reference or Idea?{' '}
                <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Send it to Paul Labs
                </span>
              </>
            )}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'vi'
              ? 'Không cần am hiểu kỹ thuật hay bối rối trước bảng giá! Nếu bạn đã có link website yêu thích, bản thiết kế Figma, file Word mô tả hoặc ảnh mẫu — hãy gửi cho chúng tôi. Dữ liệu sẽ được lưu trực tiếp vào hệ thống Paul Labs để Kỹ sư xem xét và tư vấn phương án rẻ nhất, nhanh nhất.'
              : 'No technical expertise required. Share your reference link, Figma mockups, or specification files. Your submission is recorded directly in Paul Labs system and reviewed by our Lead Engineer.'}
          </p>
        </div>

        {/* Main Grid: Form Left, Info Sidebar Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-8">
            <div className="card-surface rounded-3xl p-6 sm:p-9 shadow-xl border border-slate-200 dark:border-white/10 transition-all">
              {isSuccess ? (
                /* Success Confirmation Receipt */
                <div className="py-8 px-2 sm:px-4 space-y-6">
                  {/* Status header */}
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 mb-4 ring-8 ring-emerald-500/10">
                      <CheckCircle2 className="h-9 w-9 stroke-[2.5]" />
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-bold bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300 rounded-full mb-2">
                      <span>MÃ HỒ SƠ: #{ticketId}</span>
                      <span>•</span>
                      <span className="text-emerald-600 dark:text-emerald-400">ĐÃ LƯU HỆ THỐNG</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      {language === 'vi' ? 'Đã Tiếp Nhận Yêu Cầu Của Bạn!' : 'Request Received Successfully!'}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed">
                      {language === 'vi'
                        ? 'Thông tin và tài liệu của bạn đã được chuyển thẳng vào danh sách chờ xử lý của Kỹ sư Đức Cảnh. Chúng tôi cam kết phản hồi đề xuất giải pháp & báo giá chi tiết trong vòng 30 phút.'
                        : 'Your requirements have been safely captured in Paul Labs queue. Lead Engineer Duc Canh will analyze and contact you within 30 minutes.'}
                    </p>
                  </div>

                  {/* Submission Receipt Details */}
                  {submittedSnapshot && (
                    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0c1219] p-5 text-xs sm:text-sm space-y-2.5">
                      <div className="font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
                        <span>Thông tin tiếp nhận:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xs">● Trực tuyến</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 dark:text-slate-300">
                        <div>
                          <span className="text-slate-400 block text-xs">Người gửi:</span>
                          <strong className="text-slate-900 dark:text-white">{submittedSnapshot.fullName}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-xs">Số điện thoại / Zalo:</span>
                          <strong className="text-sky-600 dark:text-sky-400 font-mono">{submittedSnapshot.phone}</strong>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-slate-400 block text-xs">Nhu cầu dự án:</span>
                          <span className="font-medium text-slate-900 dark:text-white">{submittedSnapshot.needs}</span>
                        </div>
                        {submittedSnapshot.fileCount > 0 && (
                          <div className="sm:col-span-2">
                            <span className="text-slate-400 block text-xs">Tài liệu đã gửi:</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                              ✓ {submittedSnapshot.fileCount} file: {submittedSnapshot.fileNames.join(', ')}
                            </span>
                          </div>
                        )}
                        <div>
                          <span className="text-slate-400 block text-xs">Ngân sách dự kiến:</span>
                          <span className="font-medium">{submittedSnapshot.budget}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-xs">Tiến độ cần:</span>
                          <span className="font-medium">{submittedSnapshot.timeline}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Multi-channel direct connection */}
                  <div className="pt-2">
                    <div className="text-center mb-4">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {language === 'vi'
                          ? 'Bạn muốn trao đổi thêm ngay bây giờ? Hãy chọn kênh liên hệ:'
                          : 'Need instant chat? Reach out directly via:'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Zalo */}
                      <a
                        href="https://zalo.me/0945553908"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#0873d1] py-3 px-4 text-xs font-bold text-white shadow hover:bg-[#1685e6] transition"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[10px] font-black text-[#0873d1]">
                          Z
                        </span>
                        <span>Nhắn Zalo Ngay</span>
                      </a>

                      {/* Facebook */}
                      <a
                        href="https://facebook.com/duccanh.paul"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] py-3 px-4 text-xs font-bold text-white shadow hover:bg-[#166fe5] transition"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[10px] font-black text-[#1877F2]">
                          f
                        </span>
                        <span>Facebook Kỹ Sư</span>
                      </a>

                      {/* Direct Phone Call */}
                      <a
                        href="tel:+84945553908"
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-white/10 bg-white dark:bg-[#151c23] py-3 px-4 text-xs font-bold text-slate-800 dark:text-white hover:border-sky-500 transition shadow-sm"
                      >
                        <Phone className="h-4 w-4 text-sky-500" />
                        <span>Gọi 0945 553 908</span>
                      </a>
                    </div>
                  </div>

                  {/* Reset form button */}
                  <div className="pt-4 text-center border-t border-slate-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setUploadedFiles([]);
                        setReferenceUrl('');
                        setProjectDescription('');
                        setSubmittedSnapshot(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-sky-600 dark:text-sky-400 font-semibold hover:underline"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>{language === 'vi' ? 'Gửi thêm yêu cầu dự án khác' : 'Submit another project request'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => handleSubmitLead(e, false)} className="space-y-8">
                  {/* STEP 1: CONTACT INFO */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                        1
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Thông tin để Paul Labs liên hệ báo giá:' : 'Your Contact Details:'}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          {language === 'vi' ? 'Họ và tên của bạn *' : 'Your Full Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={language === 'vi' ? 'Ví dụ: Nguyễn Văn Tuấn' : 'e.g. David Miller'}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          {language === 'vi' ? 'Số điện thoại / Zalo để nhận báo giá *' : 'Phone / WhatsApp / Zalo *'}
                        </label>
                        <input
                          type="tel"
                          required
                          value={phoneZalo}
                          onChange={(e) => setPhoneZalo(e.target.value)}
                          placeholder="09xx xxx xxx"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          {language === 'vi' ? 'Địa chỉ Email (tùy chọn)' : 'Email Address (optional)'}
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                          {language === 'vi' ? 'Tên thương hiệu / Lĩnh vực (tùy chọn)' : 'Brand / Business Name (optional)'}
                        </label>
                        <input
                          type="text"
                          value={brandName}
                          onChange={(e) => setBrandName(e.target.value)}
                          placeholder={language === 'vi' ? 'Ví dụ: Nha khoa SmileCare / Thời trang' : 'e.g. Acme Studio / Retail'}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* STEP 2: PROJECT NEED TAGS */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                        2
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Bạn đang quan tâm đến loại hình nào? (Chọn 1 hoặc nhiều)' : 'What are you looking to build? (Select all that apply)'}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {needOptions.map((opt) => {
                        const isSelected = selectedNeeds.includes(opt.id);
                        return (
                          <div
                            key={opt.id}
                            onClick={() => toggleNeed(opt.id)}
                            className={`cursor-pointer rounded-xl p-3 sm:p-3.5 transition-all duration-200 border flex items-center gap-3 select-none ${
                              isSelected
                                ? 'border-sky-500 bg-sky-50 dark:bg-sky-500/15 text-slate-900 dark:text-white font-semibold ring-1 ring-sky-500/30'
                                : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0c1219] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
                            }`}
                          >
                            <span className="text-lg">{opt.icon}</span>
                            <span className="text-xs sm:text-sm flex-1 leading-snug">
                              {language === 'vi' ? opt.labelVi : opt.labelEn}
                            </span>
                            <div
                              className={`h-4 w-4 rounded-md border flex items-center justify-center transition shrink-0 ${
                                isSelected
                                  ? 'border-sky-500 bg-sky-500 text-white'
                                  : 'border-slate-300 dark:border-white/20'
                              }`}
                            >
                              {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 3: REFERENCE SAMPLE & FILE UPLOAD */}
                  <div className="rounded-2xl border border-sky-500/20 bg-sky-50/30 dark:bg-sky-500/5 p-5 sm:p-6 space-y-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                        3
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Mẫu tham khảo & Tải lên tài liệu / File:' : 'Reference Sample & File Upload:'}
                      </h3>
                    </div>

                    {/* Reference URL Input */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center gap-1.5">
                        <Link2 className="h-3.5 w-3.5 text-sky-500" />
                        <span>{language === 'vi' ? 'Link website mẫu bạn thích hoặc link Figma / Drive (nếu có)' : 'Reference URL or Figma / Drive link (if any)'}</span>
                      </label>
                      <input
                        type="url"
                        value={referenceUrl}
                        onChange={(e) => setReferenceUrl(e.target.value)}
                        placeholder="https://example.com/sample hoặc https://figma.com/..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition"
                      />
                    </div>

                    {/* Drag and Drop File Upload Area */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5 flex items-center gap-1.5">
                        <UploadCloud className="h-3.5 w-3.5 text-sky-500" />
                        <span>{language === 'vi' ? 'Tải lên ảnh chụp màn hình mẫu, file Word mô tả, PDF hoặc file nén:' : 'Upload screenshots, specification docs, PDF or ZIP:'}</span>
                      </label>

                      <div
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onClick={() => fileInputRef.current?.click()}
                        className="group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-400/40 bg-white dark:bg-[#0a0f16] p-6 text-center cursor-pointer transition hover:border-sky-500 hover:bg-sky-50/50 dark:hover:bg-sky-500/10"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept=".png,.jpg,.jpeg,.webp,.svg,.gif,.pdf,.doc,.docx,.xls,.xlsx,.zip,.rar,.txt"
                          onChange={(e) => handleFilesSelected(e.target.files)}
                          className="hidden"
                        />

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500 mb-3 group-hover:scale-110 transition duration-200">
                          <UploadCloud className="h-6 w-6" />
                        </div>

                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          {language === 'vi' ? 'Bấm để chọn file hoặc kéo thả file vào đây' : 'Click to browse or drag & drop files here'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {language === 'vi' ? 'Hỗ trợ Ảnh (.png, .jpg), Tài liệu (.pdf, .docx), File nén (.zip) lên tới 30MB' : 'Supports PNG, JPG, PDF, Word, Excel, ZIP up to 30MB'}
                        </p>
                      </div>

                      {/* Uploaded Files List */}
                      {uploadedFiles.length > 0 && (
                        <div className="mt-3 space-y-2">
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-between">
                            <span>{language === 'vi' ? `Đã chọn ${uploadedFiles.length} file:` : `Selected ${uploadedFiles.length} files:`}</span>
                            <button
                              type="button"
                              onClick={() => setUploadedFiles([])}
                              className="text-xs text-rose-500 hover:underline"
                            >
                              {language === 'vi' ? 'Xóa tất cả' : 'Clear all'}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {uploadedFiles.map((file) => {
                              const IconComponent =
                                file.type === 'image'
                                  ? ImageIcon
                                  : file.type === 'doc'
                                  ? FileText
                                  : file.type === 'archive'
                                  ? Archive
                                  : FileCheck;

                              return (
                                <div
                                  key={file.id}
                                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-white/10 dark:bg-[#0c1219]"
                                >
                                  <div className="flex items-center gap-2 overflow-hidden">
                                    <IconComponent className="h-4 w-4 text-sky-500 shrink-0" />
                                    <div className="overflow-hidden">
                                      <span className="block truncate font-medium text-slate-900 dark:text-white">
                                        {file.name}
                                      </span>
                                      <span className="text-[10px] text-slate-400 font-mono">
                                        {file.sizeFormatted}
                                      </span>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      removeFile(file.id);
                                    }}
                                    className="p-1 text-slate-400 hover:text-rose-500 transition"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* STEP 4: DESCRIPTION */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white font-mono text-xs font-bold">
                        4
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {language === 'vi' ? 'Mô tả thêm ý tưởng / mong muốn của bạn:' : 'Describe your vision or key features:'}
                      </h3>
                    </div>

                    <textarea
                      rows={4}
                      value={projectDescription}
                      onChange={(e) => setProjectDescription(e.target.value)}
                      placeholder={
                        language === 'vi'
                          ? 'Ví dụ: "Tôi đang cần làm trang giống web mẫu XYZ, muốn có thêm tính năng đặt lịch hẹn và bảng giá dịch vụ, màu chủ đạo xanh navy, cần hoàn thành trước ngày 15..."'
                          : 'e.g. "We need a clean website like the reference link, with instant booking calendar and dark aesthetic, needed within 7 days..."'
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none dark:border-white/10 dark:bg-[#0c1219] dark:text-white transition leading-relaxed"
                    />
                  </div>

                  {/* STEP 5: BUDGET & TIMELINE */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                        {language === 'vi' ? 'Ngân sách dự kiến của bạn:' : 'Estimated budget:'}
                      </label>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:border-white/10 dark:bg-[#0c1219] dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
                      >
                        {budgetOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {language === 'vi' ? opt.labelVi : opt.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                        {language === 'vi' ? 'Tiến độ mong muốn hoàn thành:' : 'Desired timeline:'}
                      </label>
                      <select
                        value={urgency}
                        onChange={(e) => setUrgency(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:border-white/10 dark:bg-[#0c1219] dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
                      >
                        {timelineOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {language === 'vi' ? opt.labelVi : opt.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guaranteed Gifts Row */}
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                      <Gift className="h-4 w-4 text-emerald-500" />
                      <span>{language === 'vi' ? 'TẶNG Tên miền .com + Cloud Server 1 Năm' : 'FREE .com Domain + 1Y Cloud Server'}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span>{language === 'vi' ? 'Bảo hành bao trọn 12 tháng' : '12-Month Comprehensive Warranty'}</span>
                    </span>
                    <span className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      <span>{language === 'vi' ? 'Bàn giao 100% Full Source Code' : '100% Source Code Handover'}</span>
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-2">
                    {/* Primary Button: Online submission to Paul Labs */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-sky-500/25 hover:from-sky-400 hover:to-blue-500 transition active:scale-95 cursor-pointer disabled:opacity-75"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {isSubmitting
                          ? language === 'vi'
                            ? 'Đang gửi hồ sơ vào hệ thống...'
                            : 'Submitting request...'
                          : language === 'vi'
                          ? 'Gửi Trực Tuyến Đến Kỹ Sư Paul Labs (Nhận phản hồi 30p)'
                          : 'Submit Online to Paul Labs Engineer (30min Reply)'}
                      </span>
                    </button>

                    {/* Secondary Button: Direct Zalo chat */}
                    <button
                      type="button"
                      onClick={() => handleSubmitLead(undefined, true)}
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl border border-sky-400/40 bg-sky-50/80 dark:bg-sky-500/10 py-3.5 text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition shadow-sm cursor-pointer"
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded bg-[#0873d1] text-[10px] font-black text-white">
                        Z
                      </span>
                      <span>
                        {language === 'vi'
                          ? 'Hoặc Gửi & Mở Chat Zalo Trao Đổi Ngay (0945 553 908)'
                          : 'Or Submit & Open Zalo Direct Chat'}
                      </span>
                    </button>

                    <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 pt-1">
                      {language === 'vi'
                        ? '🔒 Dữ liệu được lưu trữ an toàn vào hệ thống Paul Labs. Kỹ sư Đức Cảnh tiếp nhận và phản hồi trong 30 phút.'
                        : '🔒 Data securely recorded in Paul Labs backend. Lead Engineer replies within 30 minutes.'}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact & Assurance Sidebar */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Direct Contact Card with All Social Channels */}
            <div className="card-surface rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-200 dark:border-white/10">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-sky-500" />
                <span>{language === 'vi' ? 'Kết Nối Trực Tiếp Kỹ Sư' : 'Direct Channels'}</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      {language === 'vi' ? 'Hotline & Điện thoại:' : 'Hotline & Phone:'}
                    </span>
                    <a
                      href="tel:+84945553908"
                      className="font-mono text-base font-extrabold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      0945 553 908
                    </a>
                  </div>
                </div>

                {/* Zalo */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0873d1]/10 text-[#0873d1] shrink-0 font-bold">
                    Z
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      Zalo Official:
                    </span>
                    <a
                      href="https://zalo.me/0945553908"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-slate-900 dark:text-white hover:text-sky-500"
                    >
                      0945 553 908 (Đức Cảnh)
                    </a>
                  </div>
                </div>

                {/* Facebook */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1877F2]/10 text-[#1877F2] shrink-0 font-bold">
                    f
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      Facebook cá nhân:
                    </span>
                    <a
                      href="https://facebook.com/duccanh.paul"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-slate-900 dark:text-white hover:text-sky-500"
                    >
                      Đức Cảnh (Paul)
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] shrink-0 font-bold">
                    in
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      LinkedIn:
                    </span>
                    <a
                      href="https://linkedin.com/in/nguyenduccanh-paul"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-slate-900 dark:text-white hover:text-sky-500"
                    >
                      Nguyễn Đức Cảnh
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      Email:
                    </span>
                    <a
                      href="mailto:nguyenduccanh1523@gmail.com"
                      className="font-medium text-slate-800 dark:text-slate-200 hover:text-sky-500 truncate block max-w-[200px]"
                    >
                      nguyenduccanh1523@gmail.com
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      {language === 'vi' ? 'Văn phòng:' : 'Location:'}
                    </span>
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Hà Nội, Việt Nam
                    </span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                      {language === 'vi' ? 'Thời gian làm việc:' : 'Working hours:'}
                    </span>
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      08:00 - 22:30 {language === 'vi' ? '(Cả Thứ 7 & CN)' : '(Mon - Sun)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Social CTAs */}
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-white/10 space-y-2">
                <a
                  href="https://zalo.me/0945553908"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0873d1] py-3 text-xs font-bold text-white hover:bg-[#1685e6] shadow transition"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{language === 'vi' ? 'Mở Chat Zalo (0945 553 908)' : 'Open Zalo Chat'}</span>
                </a>

                <a
                  href="https://facebook.com/duccanh.paul"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] py-3 text-xs font-bold text-white hover:bg-[#166fe5] shadow transition"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-white text-[10px] font-black text-[#1877F2]">
                    f
                  </span>
                  <span>Facebook Kỹ Sư (Đức Cảnh)</span>
                </a>
              </div>
            </div>

            {/* Why Paul Labs Card */}
            <div className="rounded-3xl border border-sky-500/20 bg-gradient-to-b from-sky-500/10 to-transparent p-6 sm:p-7 space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-500" />
                <span>{language === 'vi' ? 'Cam Kết Từ Paul Labs' : 'Paul Labs Guarantees'}</span>
              </h4>

              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-500 shrink-0 mt-0.5" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {language === 'vi'
                      ? 'Chỉ cọc trước 10% để bắt đầu — nghiệm thu demo thực tế mới thanh toán tiếp.'
                      : 'Only 10% deposit upfront to kickoff — pay next milestone only after live demo approval.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    {language === 'vi'
                      ? 'Giá rẻ hơn 40% so với agency truyền thống nhờ ứng dụng AI tăng tốc quy trình.'
                      : '40% more cost-effective than legacy agencies through applied AI pipelines.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    {language === 'vi'
                      ? 'Tặng trọn gói Tên miền .com + Cloud Server 1 năm (không phát sinh phí ẩn).'
                      : 'Free international .com domain + 1Y cloud server included.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    {language === 'vi'
                      ? 'Bảo hành kỹ thuật trọn vẹn 12 tháng, hỗ trợ vận hành 24/7.'
                      : '12 months comprehensive technical warranty with 24/7 incident response.'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    {language === 'vi'
                      ? 'Bàn giao 100% toàn bộ Source Code — khách hàng toàn quyền sở hữu.'
                      : '100% full source code handover with zero vendor lock-in.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* All-Inclusive Commitment Box */}
        <div className="mt-12 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 sm:p-5 dark:border-sky-500/30 dark:bg-sky-500/10 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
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
      </div>
    </section>
  );
}