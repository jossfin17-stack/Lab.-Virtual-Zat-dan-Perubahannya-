import React, { useState } from 'react';
import { calculateTeacherAnalytics, getAllStudents, clearAllData } from '../utils/storage';
import { labAudio } from '../utils/audio';
import { 
  School, 
  Users, 
  Trophy, 
  BrainCircuit, 
  Download, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp,
  FileSpreadsheet,
  BookOpen
} from 'lucide-react';

interface TeacherDashboardProps {
  onStudentUpdated: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onStudentUpdated }) => {
  const analytics = calculateTeacherAnalytics();
  const allStudents = getAllStudents();
  const [copiedNotification, setCopiedNotification] = useState(false);

  const handleExportCSV = () => {
    labAudio.playClick();
    const headers = ['ID', 'Nama Siswa', 'Kelas', 'Sekolah', 'Level', 'Total XP', 'Eksperimen Selesai', 'Misi Selesai', 'Jurnal Disimpan', 'Akurasi Kuis %'];
    const rows = allStudents.map((s) => {
      const correctQuiz = Object.values(s.quizAnswers).filter(Boolean).length;
      const totalQuiz = Object.keys(s.quizAnswers).length;
      const accuracy = totalQuiz > 0 ? Math.round((correctQuiz / totalQuiz) * 100) : 0;
      return [
        s.id,
        `"${s.name}"`,
        `"${s.grade}"`,
        `"${s.school}"`,
        s.level,
        s.xp,
        s.completedExperimentIds.length,
        s.completedMissionIds.length,
        s.journals.length,
        `${accuracy}%`,
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rekap_Nilai_IPAS_VirtualLab_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleResetClass = () => {
    if (window.confirm('PERINGATAN: Apakah Anda yakin ingin mereset seluruh data siswa dan simulasi?')) {
      clearAllData();
      onStudentUpdated();
      labAudio.playSuccess();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-purple-950/40 border border-purple-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wide mb-2">
            <School className="w-3.5 h-3.5" />
            Panel Khusus Guru & Pembina Lab IPAS
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            👨‍🏫 DASHBOARD ANALITIK PEMBELAJARAN
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Pantau ketercapaian kompetensi siswa, konsep yang membutuhkan penguatan materi, serta rekap nilai praktikum virtual kelas X.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Ekspor Rekap Nilai CSV</span>
          </button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Total Siswa Aktif</span>
            <Users className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-black text-white">{analytics.totalStudents} Siswa</div>
          <div className="text-[11px] text-slate-400">Terdaftar dalam basis data kelas</div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Rata-Rata Akurasi Kuis</span>
            <BrainCircuit className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">{analytics.averageQuizScore}%</div>
          <div className="text-[11px] text-slate-400">Dari 30+ bank soal IPAS</div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Penguasaan Fisika</span>
            <TrendingUp className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-3xl font-black text-sky-400">{analytics.conceptMastery.fisika}%</div>
          <div className="text-[11px] text-slate-400">Tingkat keberhasilan indikator</div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
            <span>Penguasaan Kimia</span>
            <TrendingUp className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl font-black text-rose-400">{analytics.conceptMastery.kimia}%</div>
          <div className="text-[11px] text-slate-400">Tingkat keberhasilan indikator</div>
        </div>
      </div>

      {/* Highlights: Remediation insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="font-bold text-base text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Rekomendasi Penguatan Konsep (Remediasi)
          </h3>
          <div className="space-y-2.5">
            {analytics.hardestQuestions.map((hq, idx) => (
              <div key={idx} className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-200">
                  <span>{hq.topic}</span>
                  <span className="text-rose-400 font-mono">{hq.failureRate}% Siswa Salah</span>
                </div>
                <p className="text-slate-400 text-[11px]">{hq.recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              Eksperimen Paling Sering Diuji Siswa
            </h3>
            <div className="mt-3 space-y-2">
              {analytics.mostFrequentExperiments.map((exp, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
                  <span className="font-bold text-slate-200">{exp.name}</span>
                  <span className="text-cyan-400 font-mono font-bold">{exp.count}x Uji Coba</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
            <span className="text-xs text-slate-400">Pemeliharaan Data Kelas:</span>
            <button
              onClick={handleResetClass}
              className="px-3.5 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-800 text-rose-300 text-xs font-bold transition-colors"
            >
              Reset Data Kelas
            </button>
          </div>
        </div>
      </div>

      {/* Student Performance Roster Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-extrabold text-base text-white">Daftar Rekap Capaian Siswa</h3>
          <span className="text-xs text-slate-400 font-mono">{allStudents.length} Siswa Terdata</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[11px] uppercase tracking-wider font-bold">
                <th className="p-3.5">Nama Siswa</th>
                <th className="p-3.5">Kelas / Sekolah</th>
                <th className="p-3.5">Level</th>
                <th className="p-3.5">Total XP</th>
                <th className="p-3.5">Eksperimen</th>
                <th className="p-3.5">Misi</th>
                <th className="p-3.5">Jurnal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {allStudents.map((std) => (
                <tr key={std.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3.5 font-bold text-white">{std.name}</td>
                  <td className="p-3.5 text-slate-400">{std.grade} • {std.school}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold text-[11px]">
                      Level {std.level}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-amber-300 font-bold">{std.xp} XP</td>
                  <td className="p-3.5 text-slate-300">{std.completedExperimentIds.length} Selesai</td>
                  <td className="p-3.5 text-slate-300">{std.completedMissionIds.length} / 8</td>
                  <td className="p-3.5 text-slate-300">{std.journals.length} Catatan</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
