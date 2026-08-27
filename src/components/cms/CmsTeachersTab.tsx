import React, { useState, useRef } from 'react';
import { UserCheck, Plus, Trash2, Edit2, Upload, Phone, Check, Image as ImageIcon, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { createTeacher, updateTeacher, deleteTeacher, uploadMediaFile } from '../../services/api.ts';

export const CmsTeachersTab: React.FC = () => {
  const { cmsData, refreshCmsData, showToast } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    role: '',
    education: '',
    specialization: '',
    bio: '',
    photo: '',
    phone: '',
    order: 1
  });

  const teachers = cmsData?.teachers || [];

  const handleOpenAdd = () => {
    setForm({
      name: '',
      role: 'Guru Kelas / Pengajar Tahfizh',
      education: 'S.Pd.',
      specialization: "Tahfizh Qur'an & Adab",
      bio: "Berkomitmen membimbing anak mencintai Al-Qur'an sejak usia dini.",
      photo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
      phone: '085840829386',
      order: teachers.length + 1
    });
    setEditingId(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (teacher: any) => {
    setForm({
      name: teacher.name,
      role: teacher.role,
      education: teacher.education,
      specialization: teacher.specialization,
      bio: teacher.bio,
      photo: teacher.photo,
      phone: teacher.phone || '',
      order: teacher.order || 1
    });
    setEditingId(teacher.id);
    setIsEditing(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const res = await uploadMediaFile(file);
      setForm(prev => ({ ...prev, photo: res.url }));
      showToast('Foto guru berhasil diupload!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal upload foto', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.role) {
      showToast('Nama dan Jabatan guru wajib diisi.', 'error');
      return;
    }

    try {
      if (editingId) {
        await updateTeacher(editingId, form);
        showToast('Profil Ustadz/Ustadzah berhasil diperbarui!', 'success');
      } else {
        await createTeacher(form);
        showToast('Guru / Asatidz baru berhasil ditambahkan!', 'success');
      }
      await refreshCmsData();
      setIsEditing(false);
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan data guru', 'error');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus data ${name}?`)) return;
    try {
      await deleteTeacher(id);
      await refreshCmsData();
      showToast('Data guru berhasil dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus guru', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
            Dewan Guru & Asatidz Pembimbing
          </h2>
          <p className="text-xs sm:text-sm text-[#6A7171]">
            Kelola profil kepala sekolah, ustadz, ustadzah, dan pengajar tahfizh Al-Qur'an.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4.5 py-2.5 rounded-full shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C7A351]" />
          <span>Tambah Guru / Asatidz</span>
        </button>
      </div>

      {/* Grid of Teachers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teachers.map((teacher: any) => (
          <div
            key={teacher.id}
            className="bg-white rounded-2xl border border-[#E8E2D6] overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 bg-[#16423C]/10 overflow-hidden">
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-[#16423C]">
                  {teacher.education}
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-serif font-bold text-base text-[#16423C]">{teacher.name}</h3>
                <p className="text-xs font-semibold text-[#C7A351]">{teacher.role}</p>
                <div className="text-[11px] text-[#6A7171] bg-[#F9F7F2] p-2 rounded-xl">
                  <strong>Spesialisasi:</strong> {teacher.specialization}
                </div>
                <p className="text-xs text-[#2C3333] line-clamp-2 italic">"{teacher.bio}"</p>
              </div>
            </div>

            <div className="p-3 bg-[#F9F7F2] border-t border-[#E8E2D6] flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#6A7171]">Urutan #{teacher.order}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(teacher)}
                  className="p-1.5 text-[#16423C] hover:bg-white rounded-lg transition-colors"
                  title="Edit Data Guru"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(teacher.id, teacher.name)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Hapus Guru"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#E8E2D6] my-8 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D6] mb-4">
              <h3 className="font-serif font-bold text-lg text-[#16423C]">
                {editingId ? 'Edit Profil Guru' : 'Tambah Guru Baru'}
              </h3>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1.5 text-[#6A7171] hover:bg-[#F9F7F2] rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#16423C] mb-1">Nama Lengkap & Gelar *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ustadzah Eka Lusiana, S.Pd."
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Jabatan / Peran *</label>
                  <input
                    type="text"
                    required
                    placeholder="Kepala Sekolah / Guru Tahfizh"
                    value={form.role}
                    onChange={e => setForm({ ...form, role: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Pendidikan</label>
                  <input
                    type="text"
                    placeholder="S.Pd. / Sarjana Qur'an"
                    value={form.education}
                    onChange={e => setForm({ ...form, education: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Keahlian / Spesialisasi</label>
                <input
                  type="text"
                  placeholder="Tahfizh Al-Qur'an Juz 30 & Metode Talaqqi"
                  value={form.specialization}
                  onChange={e => setForm({ ...form, specialization: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                />
              </div>

              {/* Photo Upload & Preview */}
              <div>
                <label className="block font-bold text-[#16423C] mb-1">Foto Profil</label>
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl bg-[#F9F7F2] border border-[#E8E2D6] overflow-hidden shrink-0">
                    {form.photo ? (
                      <img src={form.photo} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#6A7171]">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="inline-flex items-center gap-1.5 bg-[#E7F0ED] hover:bg-[#D3E4DF] text-[#16423C] font-bold px-3 py-1.5 rounded-lg border border-[#BBD0CA] text-xs transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isUploading ? 'Mengunggah...' : 'Upload dari HP / Laptop'}</span>
                    </button>
                    <input
                      type="text"
                      placeholder="Atau tempel URL gambar di sini"
                      value={form.photo}
                      onChange={e => setForm({ ...form, photo: e.target.value })}
                      className="w-full p-2 rounded-lg border border-[#E8E2D6] text-[11px] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#16423C] mb-1">Bio Singkat / Visi Mengajar</label>
                <textarea
                  rows={2}
                  placeholder="Kutipan semangat mendidik..."
                  value={form.bio}
                  onChange={e => setForm({ ...form, bio: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Nomor WhatsApp (Opsional)</label>
                  <input
                    type="text"
                    placeholder="085840829386"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#16423C] mb-1">Urutan Tampilan</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={e => setForm({ ...form, order: parseInt(e.target.value) || 1 })}
                    className="w-full p-2.5 rounded-xl border border-[#E8E2D6] focus:border-[#16423C] outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-[#E8E2D6]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl text-[#6A7171] hover:bg-[#F9F7F2] font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold shadow-md"
                >
                  Simpan Guru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
