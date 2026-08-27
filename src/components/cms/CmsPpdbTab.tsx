import React, { useState } from 'react';
import {
  Users,
  Search,
  Download,
  Trash2,
  Phone,
  CheckCircle2,
  Clock,
  Filter,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext.tsx';
import { updatePpdbStatus, deletePpdb } from '../../services/api.ts';

export const CmsPpdbTab: React.FC = () => {
  const { cmsData, refreshCmsData, showToast } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [filterPayment, setFilterPayment] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const ppdbList = cmsData?.ppdb || [];

  const filteredList = ppdbList.filter((item: any) => {
    const matchStatus = filterStatus === 'ALL' || item.status === filterStatus;
    const matchPayment = filterPayment === 'ALL' || item.paymentStatus === filterPayment;
    const query = searchQuery.toLowerCase().trim();
    const matchQuery =
      !query ||
      item.studentFullName?.toLowerCase().includes(query) ||
      item.registrationNumber?.toLowerCase().includes(query) ||
      item.fatherName?.toLowerCase().includes(query) ||
      item.whatsappNumber?.includes(query);

    return matchStatus && matchPayment && matchQuery;
  });

  const handleUpdateStatus = async (id: string, status: string, paymentStatus?: string) => {
    try {
      await updatePpdbStatus(id, status, paymentStatus);
      await refreshCmsData();
      showToast('Status pendaftaran santri berhasil diperbarui!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal memperbarui status', 'error');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Hapus data pendaftaran ananda ${name}?`)) return;
    try {
      await deletePpdb(id);
      await refreshCmsData();
      showToast('Data pendaftaran santri dihapus.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus', 'error');
    }
  };

  // Export to CSV spreadsheet
  const handleExportCsv = () => {
    if (ppdbList.length === 0) {
      showToast('Belum ada data pendaftar untuk diekspor.', 'info');
      return;
    }

    const headers = [
      'No Registrasi',
      'Tanggal Daftar',
      'Nama Santri',
      'Jenis Kelamin',
      'Tempat Lahir',
      'Tanggal Lahir',
      'Pilihan Kelas',
      'Nama Ayah',
      'Nama Ibu',
      'Pekerjaan Orang Tua',
      'No WhatsApp',
      'Alamat',
      'Riwayat Belajar',
      'Status Pendaftaran',
      'Status Pembayaran'
    ];

    const rows = ppdbList.map((p: any) => [
      `"${p.registrationNumber || ''}"`,
      `"${p.submissionDate || ''}"`,
      `"${p.studentFullName || ''}"`,
      `"${p.gender === 'L' ? 'Laki-Laki' : 'Perempuan'}"`,
      `"${p.birthPlace || ''}"`,
      `"${p.birthDate || ''}"`,
      `"${p.selectedClass || ''}"`,
      `"${p.fatherName || ''}"`,
      `"${p.motherName || ''}"`,
      `"${p.parentOccupation || ''}"`,
      `"${p.whatsappNumber || ''}"`,
      `"${(p.address || '').replace(/"/g, '""')}"`,
      `"${(p.previousEducation || '').replace(/"/g, '""')}"`,
      `"${p.status || ''}"`,
      `"${p.paymentStatus || ''}"`
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `PPDB-TK-Quran-Para-Sahabat-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('File data pendaftar PPDB berhasil diunduh!', 'success');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto font-sans">
      {/* Header & Export Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#16423C]">
            Manajemen Pendaftaran PPDB Online
          </h2>
          <p className="text-xs sm:text-sm text-[#6A7171]">
            Kelola data pendaftar, observasi kelulusan, dan konfirmasi biaya pendaftaran T.A 2025/2026.
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 bg-[#16423C] hover:bg-[#1E5D53] text-white font-bold text-xs px-4.5 py-2.5 rounded-full shadow-sm transition-transform active:scale-95 shrink-0"
        >
          <FileSpreadsheet className="w-4 h-4 text-[#C7A351]" />
          <span>Export ke Excel / CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D6] shadow-xs flex flex-col md:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A7171]" />
          <input
            type="text"
            placeholder="Cari santri, no registrasi, orang tua, no WA..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E8E2D6] text-xs focus:border-[#16423C] outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full md:w-auto px-3.5 py-2 rounded-xl border border-[#E8E2D6] text-xs bg-white font-semibold text-[#16423C] outline-none"
          >
            <option value="ALL">Semua Status PPDB</option>
            <option value="SUBMITTED">Menunggu Verifikasi (SUBMITTED)</option>
            <option value="VERIFIED">Terverifikasi (VERIFIED)</option>
            <option value="INTERVIEWED">Wawancara / Observasi</option>
            <option value="ACCEPTED">Diterima (ACCEPTED)</option>
            <option value="REJECTED">Ditolak (REJECTED)</option>
          </select>

          <select
            value={filterPayment}
            onChange={(e) => setFilterPayment(e.target.value)}
            className="w-full md:w-auto px-3.5 py-2 rounded-xl border border-[#E8E2D6] text-xs bg-white font-semibold text-[#16423C] outline-none"
          >
            <option value="ALL">Semua Pembayaran</option>
            <option value="UNPAID">Belum Bayar</option>
            <option value="PENDING_VERIFICATION">Menunggu Konfirmasi</option>
            <option value="PAID">Lunas</option>
          </select>
        </div>
      </div>

      {/* Table of Applicants */}
      <div className="bg-white rounded-2xl overflow-hidden border border-[#E8E2D6] shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#F9F7F2] text-[#16423C] font-bold border-b border-[#E8E2D6]">
              <tr>
                <th className="p-3.5">No. Reg & Tanggal</th>
                <th className="p-3.5">Calon Santri</th>
                <th className="p-3.5">Orang Tua & WhatsApp</th>
                <th className="p-3.5">Kelas Pilihan</th>
                <th className="p-3.5">Status Pendaftaran</th>
                <th className="p-3.5">Status Pembayaran</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2D6]">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-[#6A7171]">
                    Tidak ada data pendaftar yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredList.map((item: any) => (
                  <tr key={item.id} className="hover:bg-[#F9F7F2]/60 transition-colors">
                    {/* Reg Number */}
                    <td className="p-3.5">
                      <span className="font-mono font-bold text-[#16423C] block">{item.registrationNumber}</span>
                      <span className="text-[11px] text-[#6A7171]">{item.submissionDate}</span>
                    </td>

                    {/* Student Info */}
                    <td className="p-3.5">
                      <span className="font-bold text-[#2C3333] block text-sm">{item.studentFullName}</span>
                      <span className="text-[11px] text-[#6A7171]">
                        {item.gender === 'L' ? 'Laki-Laki (Ikhwan)' : 'Perempuan (Akhwat)'} • {item.birthPlace}, {item.birthDate}
                      </span>
                      {item.address && (
                        <span className="text-[10px] text-[#6A7171] block truncate max-w-xs mt-0.5">
                          📍 {item.address}
                        </span>
                      )}
                    </td>

                    {/* Parents & WA */}
                    <td className="p-3.5">
                      <span className="text-[#2C3333] font-medium block">
                        Ayah: {item.fatherName}
                      </span>
                      <a
                        href={`https://wa.me/62${item.whatsappNumber?.replace(/^0/, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#16423C] font-bold hover:underline bg-[#E7F0ED] px-2 py-0.5 rounded-full mt-1"
                      >
                        <Phone className="w-3 h-3 text-emerald-600" />
                        <span>{item.whatsappNumber}</span>
                      </a>
                    </td>

                    {/* Class */}
                    <td className="p-3.5">
                      <span className="font-semibold text-[#16423C] bg-[#FDF3E6] text-[#8C6D23] px-2.5 py-1 rounded-full text-[10px] block text-center">
                        {item.selectedClass}
                      </span>
                    </td>

                    {/* PPDB Status Dropdown */}
                    <td className="p-3.5">
                      <select
                        value={item.status}
                        onChange={(e) => handleUpdateStatus(item.id, e.target.value, item.paymentStatus)}
                        className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold outline-none cursor-pointer ${
                          item.status === 'ACCEPTED'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : item.status === 'REJECTED'
                            ? 'bg-rose-50 text-rose-800 border-rose-300'
                            : item.status === 'VERIFIED'
                            ? 'bg-sky-50 text-sky-800 border-sky-300'
                            : 'bg-amber-50 text-amber-800 border-amber-300'
                        }`}
                      >
                        <option value="SUBMITTED">Menunggu Verifikasi (SUBMITTED)</option>
                        <option value="VERIFIED">Terverifikasi (VERIFIED)</option>
                        <option value="INTERVIEWED">Wawancara / Observasi</option>
                        <option value="ACCEPTED">LULUS & DITERIMA (ACCEPTED)</option>
                        <option value="REJECTED">DITOLAK (REJECTED)</option>
                      </select>
                    </td>

                    {/* Payment Status Dropdown */}
                    <td className="p-3.5">
                      <select
                        value={item.paymentStatus}
                        onChange={(e) => handleUpdateStatus(item.id, item.status, e.target.value)}
                        className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold outline-none cursor-pointer ${
                          item.paymentStatus === 'PAID'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : item.paymentStatus === 'PENDING_VERIFICATION'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : 'bg-slate-100 text-slate-700 border-slate-300'
                        }`}
                      >
                        <option value="UNPAID">Belum Bayar (UNPAID)</option>
                        <option value="PENDING_VERIFICATION">Menunggu Verif Transfer</option>
                        <option value="PAID">LUNAS (PAID)</option>
                      </select>
                    </td>

                    {/* Action buttons */}
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleDelete(item.id, item.studentFullName)}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                        title="Hapus Data Calon Santri"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
