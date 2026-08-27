import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Shield,
  UserPlus,
  Key,
  Users,
  AlertTriangle,
  History,
  FileJson,
  CheckCircle2,
  Lock,
  Trash2
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import {
  getDatabaseBackup,
  restoreDatabaseFromJson,
  resetDatabaseToDefault,
  createUserAccount,
  deleteUserAccount,
  changeUserPassword
} from '../../services/api.ts';

export const CmsBackupSecurityTab: React.FC = () => {
  const { cmsData, refreshCmsData, showToast, currentUser } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // New user form
  const [newUserForm, setNewUserForm] = useState({
    username: '',
    fullName: '',
    email: '',
    password: '',
    role: 'editor',
    phone: ''
  });

  // Password form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const auditLogs = cmsData?.auditLogs || [];
  const users = cmsData?.users || [];

  // Download complete JSON database
  const handleDownloadBackup = async () => {
    try {
      setIsProcessing(true);
      const backupData = await getDatabaseBackup();
      const jsonStr = JSON.stringify(backupData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `backup-tk-quran-para-sahabat-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Cadangan database berhasil diunduh (JSON)!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal mengunduh cadangan', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  // Restore database from JSON
  const handleFileRestore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm('PERINGATAN: Memulihkan database akan menimpa seluruh konten saat ini dengan file cadangan ini. Lanjutkan?')) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          await restoreDatabaseFromJson(parsed);
          await refreshCmsData();
          showToast('Database berhasil dipulihkan dari file JSON!', 'success');
        } catch (parseErr: any) {
          showToast('File tidak valid atau rusak: ' + parseErr.message, 'error');
        } finally {
          setIsProcessing(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsText(file);
    } catch (err: any) {
      showToast(err.message || 'Gagal memulihkan database', 'error');
      setIsProcessing(false);
    }
  };

  // Reset to default
  const handleResetToDefault = async () => {
    const confirmPrompt = prompt('Ketik "RESET" untuk mengembalikan database sekolah ke data kurikulum awal:');
    if (confirmPrompt !== 'RESET') {
      showToast('Reset dibatalkan.', 'info');
      return;
    }

    try {
      setIsProcessing(true);
      await resetDatabaseToDefault();
      await refreshCmsData();
      showToast('Database berhasil dikembalikan ke pengaturan default!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal reset database', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  // Create new user account
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUserAccount(newUserForm);
      await refreshCmsData();
      showToast(`Akun admin/editor ${newUserForm.username} berhasil dibuat!`, 'success');
      setIsNewUserModalOpen(false);
      setNewUserForm({
        username: '',
        fullName: '',
        email: '',
        password: '',
        role: 'editor',
        phone: ''
      });
    } catch (err: any) {
      showToast(err.message || 'Gagal membuat pengguna', 'error');
    }
  };

  // Change password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast('Konfirmasi password baru tidak cocok!', 'error');
      return;
    }

    try {
      await changeUserPassword(passwordForm.currentPassword, passwordForm.newPassword);
      showToast('Password Anda berhasil diganti!', 'success');
      setIsPasswordModalOpen(false);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      showToast(err.message || 'Gagal mengubah password', 'error');
    }
  };

  const handleDeleteUser = async (userId: string, username: string) => {
    if (username === currentUser?.username) {
      showToast('Anda tidak dapat menghapus akun Anda sendiri.', 'error');
      return;
    }
    if (!confirm(`Hapus akses untuk pengguna ${username}?`)) return;

    try {
      await deleteUserAccount(userId);
      await refreshCmsData();
      showToast('Akun pengguna berhasil dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus user', 'error');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      <div>
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
          Cadangan Data (Backup/Restore) & Keamanan Akun
        </h2>
        <p className="text-xs sm:text-sm text-[#6A7171]">
          Kelola pencadangan mandiri seluruh database web dalam format JSON, akun admin sekolah, dan pantau log audit.
        </p>
      </div>

      {/* Database Backup & Restore Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Backup Card */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileJson className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#16423C]">Download Cadangan Database</h3>
            <p className="text-xs text-[#6A7171]">
              Simpan seluruh data (PPDB, santri, kurikulum, guru, artikel, foto, SEO) ke dalam satu file JSON di komputer/HP Anda.
            </p>
          </div>

          <button
            onClick={handleDownloadBackup}
            disabled={isProcessing}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#C7A351]" />
            <span>{isProcessing ? 'Memproses...' : 'Unduh File JSON'}</span>
          </button>
        </div>

        {/* Restore Card */}
        <div className="bg-white p-5 rounded-2xl border border-[#E8E2D6] shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-[#16423C]">Pulihkan Database (Restore)</h3>
            <p className="text-xs text-[#6A7171]">
              Unggah file cadangan JSON yang pernah Anda unduh untuk memulihkan seluruh isi website sekolah secara instan.
            </p>
          </div>

          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileRestore}
              accept=".json,application/json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E7F0ED] hover:bg-[#D3E4DF] text-[#16423C] font-bold text-xs py-2.5 rounded-xl border border-[#BBD0CA] transition-colors"
            >
              <Upload className="w-4 h-4 text-[#16423C]" />
              <span>Pilih File JSON Cadangan</span>
            </button>
          </div>
        </div>

        {/* Reset Card */}
        <div className="bg-white p-5 rounded-2xl border border-rose-200 shadow-xs flex flex-col justify-between space-y-4 bg-rose-50/20">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-sm text-rose-900">Reset ke Standar Awal</h3>
            <p className="text-xs text-rose-700/80">
              Mengembalikan semua data ke pengaturan awal poster kurikulum TK Qur'an Para Sahabat Kampung Baru.
            </p>
          </div>

          <button
            onClick={handleResetToDefault}
            disabled={isProcessing}
            className="w-full inline-flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Reset Database</span>
          </button>
        </div>
      </div>

      {/* User Accounts Management (Admins & Teachers) */}
      <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8E2D6]">
          <div>
            <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2">
              <Users className="w-5 h-5 text-[#C7A351]" />
              <span>Manajemen Akun Pengelola Website</span>
            </h3>
            <p className="text-xs text-[#6A7171]">
              Daftar ustadz/ustadzah yang memiliki hak akses ke panel CMS.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#F9F7F2] hover:bg-[#E7F0ED] text-[#16423C] text-xs font-bold px-3.5 py-2 rounded-xl border border-[#E8E2D6]"
            >
              <Key className="w-3.5 h-3.5 text-[#C7A351]" />
              <span>Ganti Password Saya</span>
            </button>

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setIsNewUserModalOpen(true)}
                className="inline-flex items-center gap-1.5 bg-[#16423C] hover:bg-[#1E5D53] text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xs"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#C7A351]" />
                <span>Tambah Pengguna</span>
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-[#E8E2D6]">
          {users.map((u: any) => (
            <div key={u.id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-[#2C3333]">{u.fullName}</span>
                  <span className="text-[10px] font-mono text-[#6A7171]">(@{u.username})</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                      u.role === 'admin'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    }`}
                  >
                    {u.role}
                  </span>
                </div>
                <div className="text-[11px] text-[#6A7171] mt-0.5">
                  {u.email} {u.phone ? `• ${u.phone}` : ''}
                </div>
              </div>

              {currentUser?.role === 'admin' && u.username !== currentUser.username && (
                <button
                  onClick={() => handleDeleteUser(u.id, u.username)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors text-xs"
                  title="Hapus Pengguna"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Security Audit Log */}
      <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
        <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2 pb-2 border-b border-[#E8E2D6]">
          <History className="w-5 h-5 text-[#C7A351]" />
          <span>Riwayat Aktivitas & Keamanan (Audit Log)</span>
        </h3>

        <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
          {auditLogs.slice(0, 15).map((log: any) => (
            <div key={log.id} className="p-2.5 bg-[#F9F7F2] rounded-xl text-xs flex items-center justify-between gap-3 border border-[#E8E2D6]">
              <div>
                <span className="font-bold text-[#16423C] mr-2">[{log.section || log.action}]</span>
                <span className="text-[#2C3333]">{log.details}</span>
              </div>
              <div className="text-right text-[10px] text-[#6A7171] shrink-0">
                <span className="font-semibold block">{log.performedBy}</span>
                <span>{new Date(log.timestamp).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New User Modal */}
      {isNewUserModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E8E2D6] animate-in zoom-in-95">
            <h3 className="font-serif font-bold text-base text-[#16423C] mb-4 pb-2 border-b border-[#E8E2D6]">
              Tambah Pengguna CMS Baru
            </h3>
            <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#16423C] mb-1">Username Login *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: ustadz_ilyas"
                  value={newUserForm.username}
                  onChange={e => setNewUserForm({ ...newUserForm, username: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Nama Lengkap & Gelar *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ustadz Ilyas Hasim Yusuf, S.Pd."
                  value={newUserForm.fullName}
                  onChange={e => setNewUserForm({ ...newUserForm, fullName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Email</label>
                <input
                  type="email"
                  placeholder="email@sekolah.sch.id"
                  value={newUserForm.email}
                  onChange={e => setNewUserForm({ ...newUserForm, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Password Baru *</label>
                <input
                  type="password"
                  required
                  placeholder="Minimal 6 karakter"
                  value={newUserForm.password}
                  onChange={e => setNewUserForm({ ...newUserForm, password: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Hak Akses Role</label>
                <select
                  value={newUserForm.role}
                  onChange={e => setNewUserForm({ ...newUserForm, role: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none bg-white font-semibold"
                >
                  <option value="editor">Editor (Dapat mengedit konten, artikel, & santri)</option>
                  <option value="admin">Administrator Penuh (Semua akses + Backup + User)</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-[#E8E2D6]">
                <button
                  type="button"
                  onClick={() => setIsNewUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-[#6A7171] hover:bg-[#F9F7F2]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold"
                >
                  Buat Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E8E2D6] animate-in zoom-in-95">
            <h3 className="font-serif font-bold text-base text-[#16423C] mb-4 pb-2 border-b border-[#E8E2D6]">
              Ubah Password Akun ({currentUser?.username})
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#16423C] mb-1">Password Saat Ini *</label>
                <input
                  type="password"
                  required
                  value={passwordForm.currentPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Password Baru *</label>
                <input
                  type="password"
                  required
                  placeholder="Minimal 6 karakter"
                  value={passwordForm.newPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Ulangi Password Baru *</label>
                <input
                  type="password"
                  required
                  value={passwordForm.confirmPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-[#E8E2D6]">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-[#6A7171] hover:bg-[#F9F7F2]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold"
                >
                  Simpan Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
