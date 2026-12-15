'use client';

import { useEffect, useRef, useState } from 'react';
import { DemoProject } from '../types';
import { useApp } from '../context/AppContext';
import {
  X,
  CheckCircle2,
  Gift,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Tag,
  Code2,
  ExternalLink,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface DemoModalProps {
  project: DemoProject | null;
  onClose: () => void;
}

export default function DemoModal({ project, onClose }: DemoModalProps) {
  const { language, formatPrice } = useApp();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'gallery' | 'features' | 'architecture'>('gallery');
  const [discountClaimed, setDiscountClaimed] = useState(false);
  const activeThumbnail = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const thumbnail = activeThumbnail.current;
    const rail = thumbnail?.parentElement;
    if (!thumbnail || !rail || rail.scrollWidth <= rail.clientWidth) return;

    const railBounds = rail.getBoundingClientRect();
    const thumbnailBounds = thumbnail.getBoundingClientRect();
    if (thumbnailBounds.left < railBounds.left || thumbnailBounds.right > railBounds.right) {
      rail.scrollLeft += thumbnailBounds.left - railBounds.left;
    }
  }, [activeImageIndex, activeTab]);

  if (!project) return null;

  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];
  const captions = project.galleryCaptions;
  const activeCaption = captions?.[images[activeImageIndex]]?.[language];
  const displayTitle = language === 'vi' ? project.title : project.titleEn;
  const displaySubtitle = language === 'vi' ? project.subtitle : project.subtitleEn;
  const displayDesc = language === 'vi' ? project.description : project.descriptionEn;
  const displayFeatures = language === 'vi' ? project.features : project.featuresEn;
  const displayIndustry = language === 'vi' ? project.industry : project.industryEn;

  // Calculate discount price if claimed
  const finalPrice = project.priceVnd === undefined
    ? undefined
    : discountClaimed ? Math.round(project.priceVnd * 0.8) : project.priceVnd;

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#0e1520] ${captions ? 'max-w-5xl [scrollbar-color:#cbd5e1_transparent] dark:[scrollbar-color:#475569_transparent]' : 'max-w-4xl'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-500 hover:text-slate-900 dark:border-white/10 dark:bg-[#151c23] dark:text-slate-400 dark:hover:text-white transition"
          aria-label="Đóng cửa sổ"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Tags & Badges */}
        <div className={captions ? 'mb-5 sm:pr-10' : 'mb-5 pr-10'}>
          <div className={`mb-2.5 flex flex-wrap items-center gap-2 ${captions ? 'pr-10 sm:pr-0' : ''}`}>
            <span className="text-xs font-bold uppercase px-3 py-1 rounded-full bg-sky-50 text-sky-600 border border-sky-200 dark:bg-sky-500/10 dark:text-sky-400 dark:border-sky-500/20">
              {captions ? displayIndustry : `${project.category.toUpperCase()} • ${displayIndustry}`}
            </span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{language === 'vi' ? project.deliveryTime : project.deliveryTimeEn}</span>
            </span>
            {!captions && (
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20 flex items-center gap-1">
                <Gift className="h-3.5 w-3.5" />
                <span>{language === 'vi' ? 'Tặng Domain + Server 1 Năm' : 'Free Domain + Server 1Y'}</span>
              </span>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {displayTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {displaySubtitle}
          </p>
        </div>

        {/* Tab Navigation in Modal */}
        <div className="flex border-b border-slate-200 dark:border-white/10 mb-6 gap-2">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold transition border-b-2 ${
              activeTab === 'gallery'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {captions ? (language === 'vi' ? 'Ảnh giao diện' : 'Screenshots') : (language === 'vi' ? 'Hình ảnh Demo & Trực quan' : 'Screenshots & Gallery')} ({images.length})
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold transition border-b-2 ${
              activeTab === 'features'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {language === 'vi' ? 'Nghiệp vụ & Tính năng' : 'Features & Workflow'}
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`pb-3 px-3 text-xs sm:text-sm font-bold transition border-b-2 ${
              activeTab === 'architecture'
                ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {language === 'vi' ? 'Kiến trúc & Bảo mật' : 'Architecture & Security'}
          </button>
        </div>

        {/* TAB 1: Gallery & Visual Demo */}
        {activeTab === 'gallery' && (
          <div className={captions ? 'mb-6 grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_15rem]' : ''}>
            <div className={`relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 ${captions ? 'bg-slate-100 shadow-sm dark:bg-slate-950' : 'mb-4 bg-slate-950'}`}>
              {captions ? (
                <div className="flex min-h-12 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 dark:border-white/10 dark:bg-[#151c27] sm:px-4">
                  <h3 aria-live="polite" className="min-w-0 py-2 text-sm font-semibold leading-tight text-slate-900 dark:text-white">
                    {activeCaption}
                  </h3>
                  <div className="flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">
                    <span className="mr-1 text-xs tabular-nums">{activeImageIndex + 1} / {images.length}</span>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label={language === 'vi' ? 'Ảnh trước' : 'Previous screenshot'}
                      className="grid size-8 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label={language === 'vi' ? 'Ảnh tiếp theo' : 'Next screenshot'}
                      className="grid size-8 place-items-center rounded-lg border border-slate-200 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    <span className="ml-2 font-mono text-[11px] text-slate-400">
                      paul-labs.dev/{project.id}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </div>
              )}

              <div className={`relative w-full ${captions ? 'aspect-video' : 'h-64 bg-slate-950 sm:h-96'}`}>
                <Image
                  src={images[activeImageIndex]}
                  alt={activeCaption ?? `${displayTitle} preview ${activeImageIndex + 1}`}
                  fill
                  className="object-contain"
                  loading={captions ? 'eager' : undefined}
                  sizes={captions ? '(min-width: 1024px) 704px, (min-width: 640px) calc(100vw - 112px), calc(100vw - 66px)' : '(min-width: 896px) 832px, 100vw'}
                />
              </div>

              {!captions && images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white border border-white/10 hover:bg-sky-500 transition shadow-lg"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white border border-white/10 hover:bg-sky-500 transition shadow-lg"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className={captions ? 'flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1.5 lg:pb-0' : 'mb-6 flex gap-2.5 overflow-x-auto pb-3'}>
                {images.map((img, idx) => {
                  const caption = captions?.[img]?.[language];
                  const selected = activeImageIndex === idx;

                  return (
                    <button
                      type="button"
                      key={`${img}-${idx}`}
                      ref={captions && selected ? activeThumbnail : undefined}
                      onClick={() => setActiveImageIndex(idx)}
                      aria-pressed={selected}
                      className={captions
                        ? `flex w-28 shrink-0 flex-col items-start gap-2 rounded-xl border p-2 text-left transition sm:w-36 lg:w-full lg:flex-row lg:items-center lg:py-1.5 ${selected ? 'border-sky-400 bg-sky-50 text-sky-800 dark:border-sky-400/60 dark:bg-sky-500/10 dark:text-sky-200' : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5'}`
                        : `relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${selected ? 'border-sky-500 shadow-md ring-2 ring-sky-500/30' : 'border-slate-200 opacity-60 hover:opacity-100 dark:border-white/10'}`}
                    >
                      <span className={captions ? 'relative aspect-video w-full shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white dark:border-white/10 lg:w-14' : 'absolute inset-0'}>
                        <Image src={img} alt={caption ? '' : `Screenshot ${idx + 1}`} fill sizes={captions ? '(min-width: 1024px) 56px, (min-width: 640px) 128px, 96px' : '96px'} className="object-cover" />
                      </span>
                      {caption && <span className="text-xs font-medium leading-snug">{caption}</span>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Features & Workflows */}
        {activeTab === 'features' && (
          <div className="space-y-4 mb-6">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'vi' ? 'Quy trình & Tính năng cốt lõi đã hoàn thiện:' : 'Core Key Features:'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {displayFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/5 dark:bg-[#111823] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Architecture & Security */}
        {activeTab === 'architecture' && (
          <div className="space-y-4 mb-6">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'vi' ? 'Tiêu chuẩn bảo mật & Công nghệ nền tảng:' : 'Architecture & Security:'}
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {displayDesc}
            </p>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#111823]">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3">
                <Code2 className="h-4 w-4 text-sky-500" />
                {language === 'vi' ? 'Công nghệ triển khai:' : 'Tech Stack Modules:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-800 dark:border-white/5 dark:bg-[#0c1219] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Value Package & Free Gift Box */}
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/50 p-4 sm:p-5 dark:bg-emerald-950/15 mb-6">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs sm:text-sm uppercase tracking-wide mb-2">
            <Gift className="h-4 w-4" />
            <span>
              {language === 'vi'
                ? 'GÓI QUÀ TẶNG KÈM THEO DỰ ÁN (MIỄN PHÍ 100%)'
                : 'COMPLIMENTARY VALUE PACKAGE (FREE)'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>
                <strong>Tặng Tên miền .com + Cloud Server 1 năm</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>
                <strong>Bảo hành 12 tháng bao trọn gói</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>
                <strong>Bàn giao 100% Full Source Code</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & "Lấy Giá Rẻ" Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase">
                {language === 'vi' ? 'Chi phí trọn gói:' : 'Package Investment:'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
                {finalPrice === undefined
                  ? (language === 'vi' ? 'Liên hệ báo giá' : 'Request a quote')
                  : formatPrice(finalPrice)}
              </span>
              {discountClaimed && finalPrice !== undefined && (
                <span className="text-xs font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full">
                  {language === 'vi' ? 'Đã áp dụng trợ giá giảm 20%' : '20% Discount Applied'}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Live Demo Link if available */}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-sky-400 bg-sky-50 dark:bg-sky-500/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-sky-600 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-500/20 transition shadow-sm"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{language === 'vi' ? 'Xem Live Demo' : 'Live Demo'}</span>
              </a>
            )}

            {/* GitHub Repo Link if available */}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-white transition"
              >
                <Code2 className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            )}

            {/* "Lấy Giá Rẻ" Discount trigger */}
            {project.priceVnd !== undefined && !discountClaimed && (
              <button
                onClick={() => setDiscountClaimed(true)}
                className="flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300 transition"
                title="Bấm để nhận thêm trợ giá 20%"
              >
                <Tag className="h-4 w-4 text-amber-500" />
                <span>{language === 'vi' ? 'Lấy Giá Rẻ (Giảm thêm 20%)' : 'Claim 20% Discount'}</span>
              </button>
            )}

            {/* Direct Zalo / Quote CTA */}
            <Link
              href={`/quote?service=${encodeURIComponent(project.title)}`}
              onClick={onClose}
              className="flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-sky-500/25 hover:bg-sky-400 transition active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {language === 'vi' ? 'Đặt Làm Bản Này / Nhận Báo Giá' : 'Request this Build'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
