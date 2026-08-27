import React, { useState } from 'react';
import {
  Save,
  Globe,
  Building,
  CreditCard,
  Plus,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import {
  updateSchoolSettings,
  updateSeoSettings,
  createOrUpdateBank,
  deleteBank
} from '../../services/api.ts';

export const CmsSettingsSeoTab: React.FC = () => {
  const { cmsData, refreshCmsData, refreshPublicData, showToast } = useApp();

  const [settings, setSettings] = useState<any>(cmsData?.settings || {});
  const [seo, setSeo] = useState<any>(cmsData?.seo || {});
  const [isSaving, setIsSaving] = useState(false);

  // Bank Form
  const [isAddingBank, setIsAddingBank] = useState(false);
  const [bankForm, setBankForm] = useState({
    bankName: 'Bank Syariah Indonesia (BSI)',
    accountNumber: '',
    accountHolder: "TK QUR'AN PARA SAHABAT",
    instructions: 'Sertakan keterangan nama calon santri saat transfer.'
  });

  const bankAccounts = cmsData?.bankAccounts || [];

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      await updateSchoolSettings(settings);
      await updateSeoSettings(seo);
      await refreshCmsData();
      await refreshPublicData();
      showToast('Pengaturan identitas sekolah & SEO berhasil disimpan!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan pengaturan', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Add / Remove Mission Items
  const handleAddMission = () => {
    const currentMissions = settings.missions || [];
    setSettings({
      ...settings,
      missions: [...currentMissions, 'Membina adab dan akhlakul karimah sejak dini.']
    });
  };

  const handleRemoveMission = (index: number) => {
    const currentMissions = [...(settings.missions || [])];
    currentMissions.splice(index, 1);
    setSettings({ ...settings, missions: currentMissions });
  };

  const handleMissionChange = (index: number, val: string) => {
    const currentMissions = [...(settings.missions || [])];
    currentMissions[index] = val;
    setSettings({ ...settings, missions: currentMissions });
  };

  // Bank handlers
  const handleSaveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createOrUpdateBank(bankForm);
      await refreshCmsData();
      await refreshPublicData();
      setIsAddingBank(false);
      setBankForm({
        bankName: 'Bank Syariah Indonesia (BSI)',
        accountNumber: '',
        accountHolder: "TK QUR'AN PARA SAHABAT",
        instructions: 'Sertakan keterangan nama calon santri saat transfer.'
      });
      showToast('Rekening pembayaran baru berhasil ditambahkan!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan rekening', 'error');
    }
  };

  const handleDeleteBank = async (id: string) => {
    if (!confirm('Hapus rekening ini?')) return;
    try {
      await deleteBank(id);
      await refreshCmsData();
      await refreshPublicData();
      showToast('Rekening berhasil dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus rekening', 'error');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
            Pengaturan Identitas Sekolah, Rekening & SEO
          </h2>
          <p className="text-xs sm:text-sm text-[#6A7171]">
            Sesuaikan nama lembaga, slogan, sambutan, kontak WhatsApp, nomor rekening, dan kata kunci Google.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={isSaving}
          className="inline-flex items-center gap-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-md shrink-0"
        >
          <Save className="w-4 h-4 text-[#C7A351]" />
          <span>{isSaving ? 'Menyimpan...' : 'Simpan Semua Perubahan'}</span>
        </button>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-6 text-xs">
        {/* Section 1: Identitas & Visi Misi */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2 pb-2 border-b border-[#E8E2D6]">
            <Building className="w-5 h-5 text-[#C7A351]" />
            <span>Identitas Resmi & Profil Sekolah</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Nama Resmi Sekolah</label>
              <input
                type="text"
                value={settings.name || ''}
                onChange={e => setSettings({ ...settings, name: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Nomor Pokok Sekolah Nasional (NPSN)</label>
              <input
                type="text"
                value={settings.npsn || '69987214'}
                onChange={e => setSettings({ ...settings, npsn: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Slogan / Tagline Sekolah</label>
              <input
                type="text"
                value={settings.tagline || ''}
                onChange={e => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Bar Pengumuman Atas (Announcement)</label>
              <input
                type="text"
                value={settings.announcementText || ''}
                onChange={e => setSettings({ ...settings, announcementText: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#16423C] mb-1">Visi Lembaga</label>
            <textarea
              rows={2}
              value={settings.vision || ''}
              onChange={e => setSettings({ ...settings, vision: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
            />
          </div>

          {/* Dynamic Missions */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-bold text-[#16423C]">Misi Sekolah (Poin-Poin)</label>
              <button
                type="button"
                onClick={handleAddMission}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16423C] bg-[#E7F0ED] hover:bg-[#D3E4DF] px-2.5 py-1 rounded-lg"
              >
                <Plus className="w-3 h-3 text-[#16423C]" />
                <span>Tambah Butir Misi</span>
              </button>
            </div>
            <div className="space-y-2">
              {(settings.missions || []).map((m: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="font-bold text-[#16423C] w-5 text-right">{idx + 1}.</span>
                  <input
                    type="text"
                    value={m}
                    onChange={e => handleMissionChange(idx, e.target.value)}
                    className="flex-1 p-2 rounded-xl border border-[#E8E2D6] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveMission(idx)}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Kontak & Lokasi */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2 pb-2 border-b border-[#E8E2D6]">
            <Phone className="w-5 h-5 text-[#C7A351]" />
            <span>Kontak WhatsApp & Lokasi Kampung Baru</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-[#16423C] mb-1">WhatsApp 1 (Ustdz. Eka)</label>
              <input
                type="text"
                value={settings.phone1 || ''}
                onChange={e => setSettings({ ...settings, phone1: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-[#16423C] mb-1">WhatsApp 2 (Ustdz. Ilyas)</label>
              <input
                type="text"
                value={settings.phone2 || ''}
                onChange={e => setSettings({ ...settings, phone2: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Email Resmi</label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={e => setSettings({ ...settings, email: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#16423C] mb-1">Alamat Lengkap Sekolah</label>
            <textarea
              rows={2}
              value={settings.address || ''}
              onChange={e => setSettings({ ...settings, address: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
            />
          </div>
        </div>

        {/* Section 3: SEO & Google Search Console */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
          <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2 pb-2 border-b border-[#E8E2D6]">
            <Globe className="w-5 h-5 text-[#C7A351]" />
            <span>Optimasi SEO Google & Meta Tag</span>
          </h3>

          <div>
            <label className="block font-bold text-[#16423C] mb-1">Meta Title (Judul Tab & Hasil Pencarian)</label>
            <input
              type="text"
              value={seo.siteTitle || ''}
              onChange={e => setSeo({ ...seo, siteTitle: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#16423C] mb-1">Meta Description (Deskripsi Cuplikan Google)</label>
            <textarea
              rows={2}
              value={seo.metaDescription || ''}
              onChange={e => setSeo({ ...seo, metaDescription: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Target Kata Kunci (Keywords)</label>
              <input
                type="text"
                value={seo.keywords || ''}
                onChange={e => setSeo({ ...seo, keywords: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-[#16423C] mb-1">Google Search Console Verification Code</label>
              <input
                type="text"
                placeholder="google-site-verification=..."
                value={seo.googleVerificationCode || ''}
                onChange={e => setSeo({ ...seo, googleVerificationCode: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none font-mono"
              />
            </div>
          </div>
        </div>
      </form>

      {/* Section 4: Rekening Pembayaran Resmi */}
      <div className="bg-white p-6 rounded-2xl border border-[#E8E2D6] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E8E2D6]">
          <div>
            <h3 className="font-serif font-bold text-base text-[#16423C] flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#C7A351]" />
              <span>Rekening Bank / Pembayaran Resmi PPDB</span>
            </h3>
            <p className="text-xs text-[#6A7171]">
              Rekening yang ditampilkan kepada wali murid untuk transfer biaya formulir atau SPP.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAddingBank(true)}
            className="inline-flex items-center gap-1.5 bg-[#16423C] hover:bg-[#1E5D53] text-white text-xs font-bold px-3.5 py-2 rounded-xl"
          >
            <Plus className="w-3.5 h-3.5 text-[#C7A351]" />
            <span>Tambah Rekening</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bankAccounts.map((bank: any) => (
            <div key={bank.id} className="p-4 bg-[#F9F7F2] rounded-2xl border border-[#E8E2D6] flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-[#16423C] block">{bank.bankName}</span>
                <span className="font-mono text-sm font-bold text-[#C7A351] block my-1">{bank.accountNumber}</span>
                <span className="text-[11px] text-[#6A7171] block">a.n. {bank.accountHolder}</span>
                {bank.instructions && (
                  <span className="text-[10px] text-[#6A7171] block mt-1 italic">{bank.instructions}</span>
                )}
              </div>
              <button
                onClick={() => handleDeleteBank(bank.id)}
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Bank Modal */}
        {isAddingBank && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#E8E2D6] animate-in zoom-in-95">
              <h3 className="font-serif font-bold text-base text-[#16423C] mb-4 pb-2 border-b border-[#E8E2D6]">
                Tambah Rekening Pembayaran Baru
              </h3>
              <form onSubmit={handleSaveBank} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Nama Bank / E-Wallet *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Bank Syariah Indonesia (BSI)"
                    value={bankForm.bankName}
                    onChange={e => setBankForm({ ...bankForm, bankName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Nomor Rekening *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 7123456789"
                    value={bankForm.accountNumber}
                    onChange={e => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Atas Nama Pemilik Rekening *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: TK QUR'AN PARA SAHABAT"
                    value={bankForm.accountHolder}
                    onChange={e => setBankForm({ ...bankForm, accountHolder: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Catatan / Petunjuk Konfirmasi</label>
                  <input
                    type="text"
                    placeholder="Kirim bukti transfer ke WA 0858-4082-9386"
                    value={bankForm.instructions}
                    onChange={e => setBankForm({ ...bankForm, instructions: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] outline-none"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t border-[#E8E2D6]">
                  <button
                    type="button"
                    onClick={() => setIsAddingBank(false)}
                    className="px-4 py-2 rounded-xl text-[#6A7171] hover:bg-[#F9F7F2]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold"
                  >
                    Simpan Rekening
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
