import React, { useState } from 'react';
import { StudentProfile, ChangeType } from '../types';
import { deleteJournalEntry } from '../utils/storage';
import { labAudio } from '../utils/audio';
import { 
  BookOpen, 
  Search, 
  Trash2, 
  Printer, 
  Download, 
  Calendar, 
  FlaskConical, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  FileText,
  X
} from 'lucide-react';

interface JournalViewProps {
  student: StudentProfile;
  onStudentUpdated: () => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  student,
  onStudentUpdated,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | ChangeType>('all');
  const [showPrintModal, setShowPrintModal] = useState(false);

  const filteredJournals = student.journals.filter((j) => {
    const matchesSearch = j.experimentTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.materialName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (j.studentNotes && j.studentNotes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === 'all' || j.changeType === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = (id: string) => {
    labAudio.playClick();
    if (window.confirm('Hapus catatan jurnal ini dari buku praktikum?')) {
      deleteJournalEntry(id);
      onStudentUpdated();
    }
  };

  const handleDownloadJSON = () => {
    labAudio.playClick();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(student.journals, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Jurnal_Praktikum_${student.name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-sky-950/40 border border-sky-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-bold uppercase tracking-wide mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            Dokumentasi & Portofolio Siswa
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            📓 JURNAL EKSPERIMEN DIGITAL
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Kumpulan seluruh laporan hasil pengamatan praktikum mandiri siswa untuk penilaian portofolio IPAS.
          </p>
        </div>

        {/* Action Buttons: Print & Download */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              labAudio.playClick();
              setShowPrintModal(true);
            }}
            disabled={student.journals.length === 0}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Cetak Laporan</span>
          </button>

          <button
            onClick={handleDownloadJSON}
            disabled={student.journals.length === 0}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Unduh JSON</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari dalam catatan jurnal..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
          {(['all', 'fisika', 'kimia'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                labAudio.playClick();
                setFilterType(cat);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                filterType === cat
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'all' ? 'Semua Jurnal' : `Perubahan ${cat}`}
            </button>
          ))}
        </div>
      </div>

      {/* Journal List Cards */}
      {filteredJournals.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJournals.map((j) => (
            <div
              key={j.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl transition-all"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                    j.changeType === 'fisika'
                      ? 'bg-sky-950 text-sky-300 border-sky-700'
                      : 'bg-rose-950 text-rose-300 border-rose-700'
                  }`}>
                    {j.changeType === 'fisika' ? '🧊 Perubahan Fisika' : '🔥 Perubahan Kimia'}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1.5">{j.experimentTitle}</h3>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    <span>{j.timestamp}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(j.id)}
                  className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 rounded-xl transition-colors"
                  title="Hapus Jurnal"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Data Table */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-2xl border border-slate-800/80">
                <div>
                  <span className="text-[10px] text-slate-400 block">Bahan Zat:</span>
                  <strong className="text-slate-200">{j.materialName}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Perlakuan:</span>
                  <strong className="text-slate-200">{j.treatment}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Wujud Awal ➔ Akhir:</span>
                  <strong className="text-cyan-300 capitalize">{j.initialState} ➔ {j.finalState}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Zat Baru:</span>
                  <strong className={j.isNewSubstanceFormed ? 'text-rose-400' : 'text-emerald-400'}>
                    {j.isNewSubstanceFormed ? 'Ya (Senyawa Baru)' : 'Tidak Ada'}
                  </strong>
                </div>
              </div>

              {/* Observed changes */}
              <div className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                <strong className="text-white block mb-0.5 text-[11px]">Hasil Pengamatan:</strong>
                {j.observedChanges}
              </div>

              {/* Student notes if any */}
              {j.studentNotes && (
                <div className="text-xs text-amber-200/90 bg-amber-950/30 p-2.5 rounded-xl border border-amber-800/40">
                  <strong className="text-amber-300 block text-[10px] uppercase">Catatan Tambahan Siswa:</strong>
                  "{j.studentNotes}"
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
          <div className="text-base font-bold text-slate-300">Belum Ada Catatan Jurnal</div>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Lakukan eksperimen di Meja Laboratorium dan simpan hasil pengamatanmu untuk mencatatnya di lembar ini.
          </p>
        </div>
      )}

      {/* PRINTABLE MODAL */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl p-8 max-h-[85vh] overflow-y-auto print:p-0">
            <div className="flex justify-between items-start border-b pb-4 mb-6">
              <div>
                <h2 className="text-2xl font-black">LAPORAN HASIL PRAKTIKUM VIRTUAL</h2>
                <p className="text-xs text-slate-600">Mata Pelajaran: IPAS (Perubahan Fisika dan Kimia) — SMK/SMA Kelas X</p>
              </div>
              <button
                onClick={() => setShowPrintModal(false)}
                className="p-1 text-slate-400 hover:text-slate-800 print:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Student Info */}
            <div className="grid grid-cols-3 gap-3 text-xs bg-slate-100 p-4 rounded-xl mb-6 font-medium">
              <div>Nama: <strong>{student.name}</strong></div>
              <div>Kelas: <strong>{student.grade}</strong></div>
              <div>Sekolah: <strong>{student.school}</strong></div>
            </div>

            {/* Table */}
            <table className="w-full text-left border-collapse text-xs mb-6">
              <thead>
                <tr className="bg-slate-200 border-b border-slate-300 text-[10px] uppercase font-bold">
                  <th className="p-2">No</th>
                  <th className="p-2">Nama Eksperimen</th>
                  <th className="p-2">Bahan</th>
                  <th className="p-2">Perlakuan</th>
                  <th className="p-2">Zat Baru?</th>
                  <th className="p-2">Jenis Perubahan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {student.journals.map((j, idx) => (
                  <tr key={j.id}>
                    <td className="p-2">{idx + 1}</td>
                    <td className="p-2 font-bold">{j.experimentTitle}</td>
                    <td className="p-2">{j.materialName}</td>
                    <td className="p-2">{j.treatment}</td>
                    <td className="p-2">{j.isNewSubstanceFormed ? 'Ya' : 'Tidak'}</td>
                    <td className="p-2 font-bold uppercase">{j.changeType}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Print Trigger */}
            <div className="flex justify-end gap-3 print:hidden">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs rounded-xl flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Lembar Dokumen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
