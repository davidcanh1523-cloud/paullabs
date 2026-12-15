'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Inbox,
  Phone,
  MessageSquare,
  Clock,
  Trash2,
  RefreshCw,
  FileText,
  ExternalLink,
  Search,
  Filter,
  User,
  ShieldCheck,
  LogOut,
  Database,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowUpRight,
  Download,
  Calendar,
  Layers,
  ChevronRight,
  Globe,
  SlidersHorizontal,
  DollarSign,
} from 'lucide-react';

interface LeadItem {
  id: string;
  createdAt: string;
  createdAtFormatted: string;
  fullName: string;
  phone: string;
  email?: string;
  brandName?: string;
  source: string;
  projectType: string;
  needs?: string[];
  referenceUrl?: string;
  files?: Array<{ name: string; size: string; type: string }>;
  notes?: string;
  budget?: string;
  timeline?: string;
  estimatedPrice?: number;
  status: 'new' | 'contacted' | 'negotiating' | 'closed';
  updatedAt?: string;
}

export default function AdminLeadsPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [adminUser, setAdminUser] = useState<{ email: string; role: string } | null>(null);
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'inbox' | 'analytics'>('inbox');
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [dbMeta, setDbMeta] = useState<{ engine: string; isFirebase: boolean; projectId?: string | null }>({
    engine: 'Đang kết nối Firestore...',
    isFirebase: false,
  });

  // Verify Auth on mount
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const res = await fetch('/api/admin/auth');
        if (!res.ok) {
          router.push('/admin/login');
          return;
        }
        const data = await res.json();
        if (data.authenticated) {
          setAdminUser(data.user);
          setAuthChecking(false);
          fetchLeads();
        } else {
          router.push('/admin/login');
        }
      } catch (err) {
        console.error('Auth verification error:', err);
        router.push('/admin/login');
      }
    };

    verifyAuth();
  }, [router]);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads');
      const data = await res.json();
      if (data.leads) {
        setLeads(data.leads);
      }
      if (data.database) {
        setDbMeta(data.database);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!confirm('Bạn có muốn đăng xuất khỏi Bảng Quản Trị?')) return;
    try {
      await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
      router.push('/admin/login');
    } catch (err) {
      router.push('/admin/login');
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await fetch('/api/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: newStatus as any } : l))
      );
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead({ ...selectedLead, status: newStatus as any });
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa vĩnh viễn hồ sơ lead này khỏi Database?')) return;
    try {
      await fetch(`/api/leads?id=${id}`, { method: 'DELETE' });
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selectedLead?.id === id) setSelectedLead(null);
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(leads, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `paullabs_leads_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Metrics calculations
  const totalLeads = leads.length;
  const newCount = leads.filter((l) => l.status === 'new').length;
  const contactedCount = leads.filter((l) => l.status === 'contacted').length;
  const negotiatingCount = leads.filter((l) => l.status === 'negotiating').length;
  const closedCount = leads.filter((l) => l.status === 'closed').length;
  const totalEstimatedValue = leads.reduce((sum, l) => sum + (l.estimatedPrice || 0), 0);

  const filteredLeads = leads.filter((l) => {
    const q = searchTerm.toLowerCase();
    const matchSearch =
      l.fullName.toLowerCase().includes(q) ||
      l.phone.includes(q) ||
      (l.email && l.email.toLowerCase().includes(q)) ||
      l.id.toLowerCase().includes(q) ||
      (l.notes && l.notes.toLowerCase().includes(q)) ||
      (l.projectType && l.projectType.toLowerCase().includes(q));

    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    const matchSource = filterSource === 'all' || l.source === filterSource;

    return matchSearch && matchStatus && matchSource;
  });

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#070b10] flex flex-col items-center justify-center text-slate-300">
        <div className="h-9 w-9 border-3 border-sky-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wide">Đang mở không gian quản trị Paul Labs...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d14] text-slate-100 flex flex-col md:flex-row antialiased selection:bg-sky-500 selection:text-white">
      {/* ============================================================== */}
      {/* DEDICATED ADMIN SIDEBAR */}
      {/* ============================================================== */}
      <aside className="w-full md:w-72 bg-[#0c121c] border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between shrink-0">
        <div>
          {/* Admin Header Branding */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white font-extrabold shadow-lg shadow-sky-500/20">
                P
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-bold text-base text-white tracking-tight">
                  <span>Paul Labs</span>
                  <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/30">
                    Console
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">Hệ thống quản trị studio & leads</p>
              </div>
            </div>

            {/* Cloud Firestore Status Pill */}
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-emerald-300">Cloud Firestore</span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 truncate max-w-[90px]">
                {dbMeta.projectId || 'paullabs-studio'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 text-sm font-medium">
            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition ${
                activeTab === 'inbox'
                  ? 'bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Inbox className="h-4 w-4" />
                <span>Hộp thư Leads & Yêu cầu</span>
              </div>
              {newCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-500 text-slate-950">
                  {newCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition ${
                activeTab === 'analytics'
                  ? 'bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="h-4 w-4" />
                <span>Thống kê & Dự toán</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                {leads.length} leads
              </span>
            </button>

            <div className="pt-4 pb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Liên kết ngoài
            </div>

            <a
              href="http://localhost:3002"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition text-xs"
            >
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-sky-400" />
                <span>Website Khách Hàng</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
            </a>

            <a
              href="http://localhost:3002/demos"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition text-xs"
            >
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-sky-400" />
                <span>Kho Demo Thực Tế (27+)</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
            </a>

            <a
              href="https://console.firebase.google.com/project/paullabs-studio/firestore"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition text-xs"
            >
              <div className="flex items-center gap-2.5">
                <Database className="h-4 w-4 text-amber-400" />
                <span>Firebase Console ↗</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
            </a>
          </nav>
        </div>

        {/* User Profile & Logout at Bottom */}
        <div className="p-4 border-t border-white/10 bg-[#080d14]/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 font-bold border border-sky-500/30 text-xs">
                ĐC
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-white truncate">Nguyễn Đức Cảnh</p>
                <p className="text-[11px] text-slate-400 truncate">Kỹ sư trưởng</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
              title="Đăng xuất khỏi Admin"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ============================================================== */}
      {/* MAIN ADMIN WORKSPACE */}
      {/* ============================================================== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="h-16 border-b border-white/10 bg-[#0c121c]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <span>{activeTab === 'inbox' ? 'Hộp Thư Yêu Cầu & Báo Giá' : 'Thống Kê Doanh Thu & Pipeline'}</span>
            </h2>
            <span className="hidden sm:inline-block text-slate-500">•</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{leads.length} Hồ sơ đã tiếp nhận</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleExportJSON}
              className="hidden sm:flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 transition"
              title="Tải file backup JSON về máy"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Xuất JSON</span>
            </button>

            <button
              onClick={fetchLeads}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-500/30 px-3.5 py-1.5 text-xs font-bold text-sky-400 hover:bg-sky-500/25 transition cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Đồng bộ</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-6 md:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0d1420] p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold uppercase tracking-wider text-[11px]">Tổng số lead</span>
                <Inbox className="h-4 w-4 text-sky-400" />
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-white font-mono">
                {totalLeads}
              </div>
              <div className="mt-1 text-xs text-slate-500">Toàn bộ hồ sơ trong database</div>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-emerald-300">
                <span className="font-semibold uppercase tracking-wider text-[11px]">Chưa liên hệ</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                {newCount}
              </div>
              <div className="mt-1 text-xs text-emerald-400/80">Cần tư vấn / gọi Zalo ngay</div>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span className="font-semibold uppercase tracking-wider text-[11px]">Đang báo giá</span>
                <Clock className="h-4 w-4 text-amber-400" />
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">
                {negotiatingCount + contactedCount}
              </div>
              <div className="mt-1 text-xs text-amber-400/80">Đang trao đổi chốt hợp đồng</div>
            </div>

            <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs text-sky-300">
                <span className="font-semibold uppercase tracking-wider text-[11px]">Dự toán ước tính</span>
                <DollarSign className="h-4 w-4 text-sky-400" />
              </div>
              <div className="mt-3 text-xl sm:text-2xl font-extrabold text-sky-400 font-mono truncate">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalEstimatedValue)}
              </div>
              <div className="mt-1 text-xs text-sky-400/80">Tổng giá trị pipeline khách chọn</div>
            </div>
          </div>

          {/* TAB 1: INBOX LEADS */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              {/* Search & Filter Toolbar */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#0d1420] border border-white/10 rounded-2xl p-4">
                {/* Search input */}
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm tên, SĐT, Ticket ID, ghi chú..."
                    className="w-full bg-[#080d14] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                {/* Status tabs */}
                <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                  {[
                    { id: 'all', label: `Tất cả (${leads.length})` },
                    { id: 'new', label: `Mới (${newCount})` },
                    { id: 'contacted', label: `Đã liên hệ (${contactedCount})` },
                    { id: 'negotiating', label: `Đang báo giá (${negotiatingCount})` },
                    { id: 'closed', label: `Đã chốt (${closedCount})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setFilterStatus(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        filterStatus === tab.id
                          ? 'bg-sky-500 text-white font-bold'
                          : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Leads List */}
              {loading && leads.length === 0 ? (
                <div className="py-20 text-center text-sm font-medium text-slate-500">
                  Đang đồng bộ dữ liệu từ Cloud Firestore...
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-slate-400 bg-[#0d1420]/50">
                  <Inbox className="h-10 w-10 mx-auto text-slate-500 mb-3" />
                  <p className="font-semibold text-sm text-white">Chưa có yêu cầu nào phù hợp bộ lọc</p>
                  <p className="text-xs mt-1 text-slate-400">
                    Khi khách gửi form hoặc tính báo giá, hồ sơ sẽ tự động đẩy về đây theo thời gian thực.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {filteredLeads.map((lead) => {
                    const statusConfig: Record<string, { label: string; class: string }> = {
                      new: {
                        label: 'Mới nhận',
                        class: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
                      },
                      contacted: {
                        label: 'Đã liên hệ',
                        class: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
                      },
                      negotiating: {
                        label: 'Đang báo giá',
                        class: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
                      },
                      closed: {
                        label: 'Đã chốt',
                        class: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
                      },
                    };

                    const cleanPhone = lead.phone.replace(/[^0-9]/g, '');

                    return (
                      <div
                        key={lead.id}
                        className="rounded-2xl border border-white/10 bg-[#0d1420] p-5 sm:p-6 transition hover:border-sky-500/40 shadow-sm"
                      >
                        {/* Top bar of Card */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/5 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-sky-400">#{lead.id}</span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-400 flex items-center gap-1 font-mono text-[11px]">
                              <Clock className="h-3 w-3" />
                              {lead.createdAtFormatted || new Date(lead.createdAt).toLocaleString('vi-VN')}
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-slate-400 uppercase tracking-wide">
                              Nguồn: {lead.source === 'pricing_calculator' ? 'Bộ tính giá' : 'Form liên hệ'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={lead.status}
                              onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                              className={`rounded-lg border px-3 py-1 text-xs font-bold cursor-pointer bg-[#080d14] ${
                                statusConfig[lead.status]?.class || statusConfig.new.class
                              }`}
                            >
                              <option value="new">Mới nhận</option>
                              <option value="contacted">Đã liên hệ</option>
                              <option value="negotiating">Đang báo giá</option>
                              <option value="closed">Đã chốt hợp đồng</option>
                            </select>

                            <button
                              onClick={() => handleDelete(lead.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-400 transition rounded hover:bg-white/5"
                              title="Xóa lead này"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {/* Card Content Grid */}
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                          {/* Col 1: Customer identity & direct action */}
                          <div>
                            <div className="text-base font-extrabold text-white flex items-center gap-2">
                              <User className="h-4 w-4 text-sky-400" />
                              <span>{lead.fullName}</span>
                            </div>
                            {lead.brandName && (
                              <p className="text-xs text-slate-400 mt-0.5">
                                Doanh nghiệp: <strong className="text-slate-200">{lead.brandName}</strong>
                              </p>
                            )}

                            <div className="mt-2 space-y-1 text-xs">
                              <div className="flex items-center gap-2 font-mono font-bold text-sky-400">
                                <Phone className="h-3.5 w-3.5 text-slate-500" />
                                <a href={`tel:${lead.phone}`} className="hover:underline">
                                  {lead.phone}
                                </a>
                              </div>
                              {lead.email && (
                                <div className="text-slate-400 truncate">
                                  <span>✉️ </span>
                                  <a href={`mailto:${lead.email}`} className="hover:underline">
                                    {lead.email}
                                  </a>
                                </div>
                              )}
                            </div>

                            {/* Direct Action Buttons */}
                            <div className="mt-4 flex items-center gap-2">
                              <a
                                href={`https://zalo.me/${cleanPhone}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0873d1] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1083e5] transition shadow-md shadow-[#0873d1]/20"
                              >
                                <MessageSquare className="h-3.5 w-3.5" />
                                <span>Nhắn Zalo</span>
                              </a>
                              <a
                                href={`tel:${lead.phone}`}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 transition"
                              >
                                <Phone className="h-3 w-3" />
                                <span>Gọi điện</span>
                              </a>
                            </div>
                          </div>

                          {/* Col 2: Project specifications & budget */}
                          <div className="border-t md:border-t-0 md:border-l border-white/5 pt-3 md:pt-0 md:pl-5 text-xs space-y-2">
                            <div>
                              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                                Gói dịch vụ quan tâm:
                              </span>
                              <span className="text-sm font-bold text-white">
                                {lead.projectType || 'Tư vấn tổng quát'}
                              </span>
                            </div>

                            {lead.estimatedPrice ? (
                              <div>
                                <span className="text-[10px] uppercase font-bold text-slate-500 block">
                                  Dự toán ước tính:
                                </span>
                                <span className="text-base font-extrabold text-emerald-400 font-mono">
                                  {new Intl.NumberFormat('vi-VN', {
                                    style: 'currency',
                                    currency: 'VND',
                                  }).format(lead.estimatedPrice)}
                                </span>
                              </div>
                            ) : null}

                            {lead.needs && lead.needs.length > 0 && (
                              <div>
                                <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                                  Tính năng bổ sung:
                                </span>
                                <div className="flex flex-wrap gap-1">
                                  {lead.needs.map((n, i) => (
                                    <span
                                      key={i}
                                      className="rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 px-2 py-0.5 text-[11px]"
                                    >
                                      {n}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Col 3: Customer notes, references & files */}
                          <div className="border-t md:border-t-0 md:border-l border-white/5 pt-3 md:pt-0 md:pl-5 text-xs">
                            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                              Ghi chú yêu cầu của khách:
                            </span>
                            <div className="rounded-xl bg-[#080d14] border border-white/5 p-3 text-slate-300 leading-relaxed min-h-[60px]">
                              {lead.notes ? lead.notes : <span className="text-slate-500 italic">Không có ghi chú thêm</span>}
                            </div>

                            {lead.referenceUrl && (
                              <div className="mt-2 flex items-center gap-1.5 text-xs text-sky-400">
                                <ExternalLink className="h-3 w-3 shrink-0" />
                                <span className="text-slate-400">Web mẫu:</span>
                                <a
                                  href={lead.referenceUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="truncate underline font-medium hover:text-sky-300"
                                >
                                  {lead.referenceUrl}
                                </a>
                              </div>
                            )}

                            {lead.files && lead.files.length > 0 && (
                              <div className="mt-2 space-y-1">
                                <span className="text-[10px] uppercase font-bold text-slate-500 block">
                                  File đính kèm ({lead.files.length}):
                                </span>
                                {lead.files.map((f, fi) => (
                                  <div
                                    key={fi}
                                    className="flex items-center gap-1.5 text-[11px] text-slate-300 bg-white/5 p-1 rounded border border-white/10"
                                  >
                                    <FileText className="h-3 w-3 text-sky-400 shrink-0" />
                                    <span className="truncate flex-1">{f.name}</span>
                                    <span className="text-slate-500 text-[10px]">{f.size}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ANALYTICS & INSIGHTS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#0d1420] p-6">
                <h3 className="text-base font-bold text-white mb-4">
                  Phân Bổ Yêu Cầu Theo Trạng Thái (Conversion Funnel)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-xs text-emerald-400 font-semibold">Mới nhận</span>
                    <div className="text-2xl font-extrabold text-white font-mono mt-1">{newCount}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-xs text-blue-400 font-semibold">Đã liên hệ</span>
                    <div className="text-2xl font-extrabold text-white font-mono mt-1">{contactedCount}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <span className="text-xs text-amber-400 font-semibold">Đang trao đổi</span>
                    <div className="text-2xl font-extrabold text-white font-mono mt-1">{negotiatingCount}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <span className="text-xs text-purple-400 font-semibold">Đã chốt</span>
                    <div className="text-2xl font-extrabold text-white font-mono mt-1">{closedCount}</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d1420] p-6 space-y-4">
                <h3 className="text-base font-bold text-white">
                  Thông Tin Kết Nối Cloud Firestore
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="p-3 bg-[#080d14] rounded-xl border border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">Engine</span>
                    <span className="text-emerald-400 font-bold">{dbMeta.engine}</span>
                  </div>
                  <div className="p-3 bg-[#080d14] rounded-xl border border-white/5">
                    <span className="text-slate-500 block text-[10px] uppercase">Firebase Project ID</span>
                    <span className="text-sky-400 font-bold">{dbMeta.projectId || 'paullabs-studio'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
