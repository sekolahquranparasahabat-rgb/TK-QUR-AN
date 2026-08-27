import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  Image as ImageIcon,
  FileText,
  Calendar,
  Settings,
  LogOut,
  Award,
  CreditCard,
  Plus,
  Trash2,
  Edit2,
  Search,
  ExternalLink,
  Shield,
  Save,
  CheckCircle,
  Clock,
  Database,
  Upload,
  Sparkles,
  Phone
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { CmsPpdbTab } from './CmsPpdbTab.tsx';
import { CmsTeachersTab } from './CmsTeachersTab.tsx';
import { CmsBackupSecurityTab } from './CmsBackupSecurityTab.tsx';
import { CmsSettingsSeoTab } from './CmsSettingsSeoTab.tsx';
import {
  createProgram,
  deleteProgram,
  createTahfizh,
  deleteTahfizh,
  createGalleryItem,
  deleteGalleryItem,
  createArticle,
  deleteArticle,
  createOrUpdateStudent,
  deleteStudent,
  createSchedule,
  deleteSchedule,
  uploadMediaFile
} from '../../services/api.ts';

export const CmsLayout: React.FC = () => {
  const { isCmsOpen, setIsCmsOpen, currentUser, logout, cmsData, refreshCmsData, refreshPublicData, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  if (!isCmsOpen) return null;

  // Modals and form states for remaining tabs
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({
    nis: `2025${Math.floor(100 + Math.random() * 900)}`,
    fullName: '',
    className: 'Kelompok A (Usia 3.5 - 4.5 Tahun)',
    lastMemorizedSurah: 'An-Naas',
    lastMemorizedAyah: 'Selesai 6 Ayat',
    totalSurahsMemorized: 5,
    targetSurahsTotal: 22,
    adabRating: 5,
    wuduPrayerRating: 4,
    socialSkillRating: 5,
    teacherNotes: 'Ananda sangat antusias saat talaqqi dan beradab sopan.'
  });

  const [showAddArticle, setShowAddArticle] = useState(false);
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Parenting Islami',
    excerpt: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    tags: 'Parenting, Tahfizh'
  });

  const [showAddGallery, setShowAddGallery] = useState(false);
  const [newGallery, setNewGallery] = useState({
    title: '',
    category: 'Tahfizh',
    imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
    caption: ''
  });

  const [showAddProgram, setShowAddProgram] = useState(false);
  const [newProgram, setNewProgram] = useState({
    title: '',
    category: 'Kelas Reguler',
    ageGroup: 'Usia 4 - 6 Tahun',
    iconName: 'BookOpen',
    shortDesc: '',
    fullDesc: '',
    targetOutput: ['Hafal Surat Pendek', 'Adab Makan & Minum']
  });

  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '08:00 - 10:30 WIB',
    location: 'Aula TK Qur\'an Para Sahabat',
    description: '',
    category: 'Akademik'
  });

  // Student CRUD
  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.fullName) {
      showToast('Nama santri wajib diisi.', 'error');
      return;
    }
    try {
      await createOrUpdateStudent(newStudent);
      await refreshCmsData();
      setShowAddStudent(false);
      showToast('Data santri berhasil ditambahkan ke Mutaba\'ah!', 'success');
      setNewStudent({
        nis: `2025${Math.floor(100 + Math.random() * 900)}`,
        fullName: '',
        className: 'Kelompok A (Usia 3.5 - 4.5 Tahun)',
        lastMemorizedSurah: 'An-Naas',
        lastMemorizedAyah: 'Selesai 6 Ayat',
        totalSurahsMemorized: 5,
        targetSurahsTotal: 22,
        adabRating: 5,
        wuduPrayerRating: 4,
        socialSkillRating: 5,
        teacherNotes: 'Ananda sangat antusias saat talaqqi dan beradab sopan.'
      });
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteStudent = async (id: string, name: string) => {
    if (!confirm(`Hapus data mutaba'ah ananda ${name}?`)) return;
    try {
      await deleteStudent(id);
      await refreshCmsData();
      showToast('Data santri berhasil dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Article CRUD
  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createArticle({
        ...newArticle,
        tags: newArticle.tags.split(',').map(t => t.trim())
      });
      await refreshCmsData();
      await refreshPublicData();
      setShowAddArticle(false);
      showToast('Artikel baru berhasil diterbitkan!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!confirm('Hapus artikel ini?')) return;
    try {
      await deleteArticle(id);
      await refreshCmsData();
      await refreshPublicData();
      showToast('Artikel dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Gallery CRUD
  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createGalleryItem(newGallery);
      await refreshCmsData();
      await refreshPublicData();
      setShowAddGallery(false);
      showToast('Foto baru ditambahkan ke galeri!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm('Hapus foto ini?')) return;
    try {
      await deleteGalleryItem(id);
      await refreshCmsData();
      await refreshPublicData();
      showToast('Foto dihapus dari galeri.', 'info');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Schedule CRUD
  const handleAddSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSchedule(newSchedule);
      await refreshCmsData();
      await refreshPublicData();
      setShowAddSchedule(false);
      showToast('Agenda kegiatan berhasil ditambahkan!', 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteSchedule = async (id: string) => {
    if (!confirm('Hapus agenda ini?')) return;
    try {
      await deleteSchedule(id);
      await refreshCmsData();
      await refreshPublicData();
      showToast('Agenda kegiatan dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'ppdb', label: 'Kelola PPDB', icon: Users, badge: cmsData?.ppdb?.length },
    { id: 'students', label: "Mutaba'ah Santri", icon: Award },
    { id: 'teachers', label: 'Guru & Asatidz', icon: GraduationCap },
    { id: 'gallery', label: 'Galeri Foto', icon: ImageIcon },
    { id: 'articles', label: 'Berita & Artikel', icon: FileText },
    { id: 'schedules', label: 'Kalender & Agenda', icon: Calendar },
    { id: 'settings', label: 'Pengaturan & SEO', icon: Settings },
    { id: 'backup', label: 'Backup & Keamanan', icon: Database }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-xs flex flex-col animate-in fade-in duration-200 font-sans">
      
      {/* Top Header */}
      <header className="bg-[#16423C] text-white px-4 sm:px-6 py-3 border-b border-[#2D5A53] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0F2F2B] flex items-center justify-center font-black text-[#C7A351] border border-[#C7A351]/40">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-serif font-bold text-white tracking-wide">
                PANEL CMS SEKOLAH
              </h1>
              <span className="text-[10px] bg-[#C7A351] text-[#16423C] font-bold px-2 py-0.5 rounded-full uppercase">
                {currentUser?.role || 'Admin'}
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-[#E7F0ED]/70">
              TK Qur'an Para Sahabat Kampung Baru
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCmsOpen(false)}
            className="text-xs text-[#E7F0ED]/90 hover:text-white bg-[#1E5D53] hover:bg-[#256F64] px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lihat Web</span>
          </button>
          
          <button
            onClick={logout}
            className="text-xs text-rose-300 hover:text-rose-100 bg-rose-950/40 hover:bg-rose-900/60 px-3.5 py-1.5 rounded-full border border-rose-800/40 transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </header>

      {/* Main CMS Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar Nav */}
        <aside className="w-20 sm:w-64 bg-[#16423C] border-r border-[#2D5A53] flex flex-col justify-between py-4 overflow-y-auto">
          <div className="space-y-1 px-2 sm:px-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#C7A351] text-[#16423C] font-bold shadow-md'
                      : 'text-[#E7F0ED]/80 hover:bg-[#1E5D53] hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#16423C]' : 'text-[#C7A351]'}`} />
                  <span className="hidden sm:inline truncate">{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`hidden sm:inline-block ml-auto text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-[#16423C] text-[#C7A351]' : 'bg-[#0F2F2B] text-[#C7A351]'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="px-3 pt-3 border-t border-[#2D5A53] text-[11px] text-[#E7F0ED]/60 hidden sm:block">
            <p>Login sebagai: <strong className="text-white">{currentUser?.fullName}</strong></p>
            <p className="text-[10px] text-[#C7A351]">TK Qur'an Para Sahabat</p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-[#F9F7F2] overflow-y-auto p-4 sm:p-8">
          
          {/* TAB: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
                  Ringkasan & Statistik Sekolah
                </h2>
                <p className="text-xs sm:text-sm text-[#6A7171]">
                  Data pemantauan pendaftaran santri baru, capaian hafalan, dan aktivitas terkini.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs">
                  <span className="text-xs font-bold text-[#6A7171] block mb-1">Total Pendaftar PPDB</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">{cmsData?.ppdb?.length || 0}</span>
                  <span className="text-[11px] text-[#6A7171] block mt-1">Calon Santri 2025/2026</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs">
                  <span className="text-xs font-bold text-[#6A7171] block mb-1">Santri Mutaba'ah</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-[#C7A351]">{cmsData?.students?.length || 0}</span>
                  <span className="text-[11px] text-[#6A7171] block mt-1">Tercatat di Portal Hafalan</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs">
                  <span className="text-xs font-bold text-[#6A7171] block mb-1">Dewan Guru & Asatidz</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">{cmsData?.teachers?.length || 0}</span>
                  <span className="text-[11px] text-[#6A7171] block mt-1">Pendidik & Pembimbing</span>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs">
                  <span className="text-xs font-bold text-[#6A7171] block mb-1">Artikel & Panduan</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-[#16423C]">{cmsData?.articles?.length || 0}</span>
                  <span className="text-[11px] text-[#6A7171] block mt-1">Berita & Parenting</span>
                </div>
              </div>

              {/* Quick Action Shortcuts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('ppdb')}
                  className="p-5 bg-white rounded-2xl border border-[#E8E2D6] shadow-xs hover:border-[#16423C] text-left transition-colors flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#16423C]">Kelola Pendaftaran PPDB</h4>
                    <p className="text-xs text-[#6A7171] mt-0.5">Verifikasi pendaftar & export Excel/CSV</p>
                  </div>
                  <span className="text-[#C7A351] text-lg font-bold">›</span>
                </button>

                <button
                  onClick={() => setActiveTab('teachers')}
                  className="p-5 bg-white rounded-2xl border border-[#E8E2D6] shadow-xs hover:border-[#16423C] text-left transition-colors flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#16423C]">Upload Foto & Profil Guru</h4>
                    <p className="text-xs text-[#6A7171] mt-0.5">Tambah ustadz/ustadzah baru</p>
                  </div>
                  <span className="text-[#C7A351] text-lg font-bold">›</span>
                </button>

                <button
                  onClick={() => setActiveTab('backup')}
                  className="p-5 bg-white rounded-2xl border border-[#E8E2D6] shadow-xs hover:border-[#16423C] text-left transition-colors flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-[#16423C]">Download Cadangan Data</h4>
                    <p className="text-xs text-[#6A7171] mt-0.5">1-Klik simpan database ke JSON</p>
                  </div>
                  <span className="text-[#C7A351] text-lg font-bold">›</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB: KELOLA PPDB */}
          {activeTab === 'ppdb' && <CmsPpdbTab />}

          {/* TAB: MUTABA'AH SANTRI */}
          {activeTab === 'students' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
                    Mutaba'ah & Progres Hafalan Santri
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6A7171]">
                    Data yang dicari wali murid di portal untuk melihat capaian tahfizh dan nilai adab ananda.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddStudent(true)}
                  className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-[#C7A351]" />
                  <span>Tambah Data Santri</span>
                </button>
              </div>

              {/* Add Student Modal */}
              {showAddStudent && (
                <div className="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-md animate-in fade-in">
                  <h3 className="text-base font-serif font-bold text-[#16423C] mb-4">Input Data Progres Santri Baru</h3>
                  <form onSubmit={handleAddStudent} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-bold text-[#16423C] mb-1">Nomor Induk Santri (NIS) *</label>
                        <input
                          type="text"
                          required
                          value={newStudent.nis}
                          onChange={(e) => setNewStudent({ ...newStudent, nis: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-bold text-[#16423C] mb-1">Nama Lengkap Santri *</label>
                        <input
                          type="text"
                          required
                          placeholder="Nama lengkap ananda"
                          value={newStudent.fullName}
                          onChange={(e) => setNewStudent({ ...newStudent, fullName: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-[#16423C] mb-1">Kelompok Kelas</label>
                        <input
                          type="text"
                          value={newStudent.className}
                          onChange={(e) => setNewStudent({ ...newStudent, className: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#16423C] mb-1">Surat Terakhir</label>
                        <input
                          type="text"
                          value={newStudent.lastMemorizedSurah}
                          onChange={(e) => setNewStudent({ ...newStudent, lastMemorizedSurah: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Catatan Ustadzah / Evaluasi Adab</label>
                      <textarea
                        rows={2}
                        value={newStudent.teacherNotes}
                        onChange={(e) => setNewStudent({ ...newStudent, teacherNotes: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddStudent(false)}
                        className="px-4 py-2 bg-[#F9F7F2] rounded-xl text-[#6A7171] font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold rounded-xl"
                      >
                        Simpan Santri
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Students Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cmsData?.students?.map((s: any) => (
                  <div key={s.id} className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#C7A351] bg-[#FDF3E6] px-2 py-0.5 rounded-full">
                          NIS: {s.studentId || s.nis}
                        </span>
                        <span className="text-[10px] text-[#6A7171]">{s.className}</span>
                      </div>
                      <h4 className="text-base font-serif font-bold text-[#16423C] mt-2">{s.fullName}</h4>
                      <div className="text-xs text-[#2C3333] space-y-1 mt-2 bg-[#F9F7F2] p-2.5 rounded-xl">
                        <p><strong>Hafalan:</strong> QS. {s.lastMemorizedSurah || s.currentSurah} ({s.lastMemorizedAyah || ''})</p>
                        <p><strong>Capaian:</strong> {s.totalSurahsMemorized || 0} Surat Tuntas</p>
                        {s.teacherNotes && <p className="text-[11px] text-[#6A7171] italic mt-1">"{s.teacherNotes}"</p>}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E8E2D6] flex justify-end">
                      <button
                        onClick={() => handleDeleteStudent(s.id, s.fullName)}
                        className="text-xs text-rose-600 hover:bg-rose-50 p-1.5 rounded-lg flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: GURU & ASATIDZ */}
          {activeTab === 'teachers' && <CmsTeachersTab />}

          {/* TAB: GALERI FOTO */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">Manajemen Galeri Dokumentasi</h2>
                  <p className="text-xs sm:text-sm text-[#6A7171]">Kelola foto aktivitas belajar, tahfizh, manasik, dan outing santri.</p>
                </div>
                <button
                  onClick={() => setShowAddGallery(true)}
                  className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-[#C7A351]" />
                  <span>Tambah Foto Galeri</span>
                </button>
              </div>

              {showAddGallery && (
                <div className="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-md">
                  <h3 className="text-base font-serif font-bold text-[#16423C] mb-4">Upload Foto Dokumentasi Baru</h3>
                  <form onSubmit={handleAddGallery} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Judul Aktivitas *</label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Talaqqi Surat Pendek Kelompok A"
                        value={newGallery.title}
                        onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">URL Gambar *</label>
                      <input
                        type="text"
                        required
                        placeholder="https://..."
                        value={newGallery.imageUrl}
                        onChange={(e) => setNewGallery({ ...newGallery, imageUrl: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Keterangan / Caption</label>
                      <textarea
                        rows={2}
                        value={newGallery.caption}
                        onChange={(e) => setNewGallery({ ...newGallery, caption: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddGallery(false)}
                        className="px-4 py-2 bg-[#F9F7F2] rounded-xl text-[#6A7171] font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#16423C] text-white font-bold rounded-xl"
                      >
                        Simpan Foto
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {cmsData?.gallery?.map((img: any) => (
                  <div key={img.id} className="bg-white rounded-2xl overflow-hidden border border-[#E8E2D6] relative group">
                    <img src={img.imageUrl} alt={img.title} className="aspect-4/3 w-full object-cover" referrerPolicy="no-referrer" />
                    <div className="p-3">
                      <h5 className="text-xs font-bold text-[#16423C] truncate">{img.title}</h5>
                      <span className="text-[10px] text-[#6A7171]">{img.category}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteGallery(img.id)}
                      className="absolute top-2 right-2 bg-rose-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: BERITA & ARTIKEL */}
          {activeTab === 'articles' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">Manajemen Berita & Parenting</h2>
                  <p className="text-xs sm:text-sm text-[#6A7171]">Tulis artikel edukasi islami dan pengumuman sekolah.</p>
                </div>
                <button
                  onClick={() => setShowAddArticle(true)}
                  className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-[#C7A351]" />
                  <span>Tulis Artikel Baru</span>
                </button>
              </div>

              {showAddArticle && (
                <div className="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-md">
                  <h3 className="text-base font-serif font-bold text-[#16423C] mb-4">Tulis Artikel Baru</h3>
                  <form onSubmit={handleAddArticle} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Judul Artikel *</label>
                      <input
                        type="text"
                        required
                        value={newArticle.title}
                        onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Ringkasan Cuplikan *</label>
                      <textarea
                        rows={2}
                        required
                        value={newArticle.excerpt}
                        onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Konten Lengkap *</label>
                      <textarea
                        rows={6}
                        required
                        value={newArticle.content}
                        onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddArticle(false)}
                        className="px-4 py-2 bg-[#F9F7F2] rounded-xl text-[#6A7171] font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#16423C] text-white font-bold rounded-xl"
                      >
                        Terbitkan Artikel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cmsData?.articles?.map((art: any) => (
                  <div key={art.id} className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs flex justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-[#16423C] bg-[#E7F0ED] px-2 py-0.5 rounded-full">{art.category}</span>
                      <h4 className="text-sm font-serif font-bold text-[#16423C] mt-2 mb-1">{art.title}</h4>
                      <p className="text-xs text-[#6A7171] line-clamp-2">{art.excerpt}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteArticle(art.id)}
                      className="text-rose-600 p-2 hover:bg-rose-50 rounded-lg self-start shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: KALENDER & AGENDA */}
          {activeTab === 'schedules' && (
            <div className="space-y-6 max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">Kalender Agenda Kegiatan</h2>
                  <p className="text-xs sm:text-sm text-[#6A7171]">Kelola jadwal ujian tahfizh, manasik haji cilik, dan hari libur.</p>
                </div>
                <button
                  onClick={() => setShowAddSchedule(true)}
                  className="bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4 text-[#C7A351]" />
                  <span>Tambah Agenda</span>
                </button>
              </div>

              {showAddSchedule && (
                <div className="bg-white rounded-2xl p-6 border border-[#E8E2D6] shadow-md">
                  <h3 className="text-base font-serif font-bold text-[#16423C] mb-4">Input Agenda Baru</h3>
                  <form onSubmit={handleAddSchedule} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-[#16423C] mb-1">Nama Kegiatan *</label>
                      <input
                        type="text"
                        required
                        value={newSchedule.title}
                        onChange={(e) => setNewSchedule({ ...newSchedule, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-[#16423C] mb-1">Tanggal</label>
                        <input
                          type="date"
                          value={newSchedule.date}
                          onChange={(e) => setNewSchedule({ ...newSchedule, date: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#16423C] mb-1">Waktu / Jam</label>
                        <input
                          type="text"
                          value={newSchedule.time}
                          onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddSchedule(false)}
                        className="px-4 py-2 bg-[#F9F7F2] rounded-xl text-[#6A7171] font-bold"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#16423C] text-white font-bold rounded-xl"
                      >
                        Simpan Agenda
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cmsData?.schedules?.map((sch: any) => (
                  <div key={sch.id} className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-[#C7A351] bg-[#FDF3E6] px-2 py-0.5 rounded-full">{sch.date}</span>
                      <h4 className="text-sm font-serif font-bold text-[#16423C] mt-2 mb-1">{sch.title}</h4>
                      <p className="text-xs text-[#6A7171]">🕒 {sch.time} • 📍 {sch.location}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSchedule(sch.id)}
                      className="text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PENGATURAN & SEO */}
          {activeTab === 'settings' && <CmsSettingsSeoTab />}

          {/* TAB: BACKUP & KEAMANAN */}
          {activeTab === 'backup' && <CmsBackupSecurityTab />}

        </main>
      </div>
    </div>
  );
};
