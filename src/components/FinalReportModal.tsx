import React from 'react';
import { StudentProfile } from '../types';
import { getLevelInfo } from '../utils/storage';
import { labAudio } from '../utils/audio';
import { 
  GraduationCap, 
  Trophy, 
  Award, 
  Printer, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles, 
  X,
  BookOpen,
  FlaskConical,
  BrainCircuit,
  ArrowRight
} from 'lucide-react';

interface FinalReportModalProps {
  student: StudentProfile;
  onClose: () => void;
  onRetake: () => void;
}

export const FinalReportModal: React.FC<FinalReportModalProps> = ({
  student,
  onClose,
  onRetake,
}) => {
  const levelInfo = getLevelInfo(student.xp);

  // Score Calculations
  const expScore = Math.min(100, Math.round((student.completedExperimentIds.length / 12) * 100));
  const missionScore = Math.min(100, Math.round((student.completedMissionIds.length / 8) * 100));
  
  const correctQuiz = Object.values(student.quizAnswers).filter(Boolean).length;
  const quizScore = Math.min(100, Math.round((correctQuiz / 15) * 100)); // normalized to 15 answered correctly for full 100
  
  const journalScore = Math.min(100, Math.round((student.journals.length / 6) * 100));

  // Weighted Final Grade
  const finalCompositeScore = Math.round(
    expScore * 0.35 + quizScore * 0.35 + missionScore * 0.15 + journalScore * 0.15
  );

  let predicate = 'Sangat Baik (A)';
  let badgeColor = 'from-amber-400 to-yellow-500 text-slate-950';
  let recommendation = 'Selamat! Kamu telah menguasai seluruh indikator perubahan fisika dan kimia dengan sangat prima.';

  if (finalCompositeScore < 60) {
    predicate = 'Perlu Bimbingan (D)';
    badgeColor = 'from-rose-500 to-red-600 text-white';
    recommendation = 'Disarankan untuk mengulang eksperimen pembakaran dan reaksi asam-basa, serta membaca kembali matriks perbandingan sifat zat.';
  } else if (finalCompositeScore < 75) {
    predicate = 'Cukup (C)';
    badgeColor = 'from-sky-400 to-blue-500 text-slate-950';
    recommendation = 'Pemahaman dasarmu sudah baik. Perbanyak latihan membedakan bukti reaksi kimia seperti pembentukan endapan dan gas.';
  } else if (finalCompositeScore < 88) {
    predicate = 'Baik (B)';
    badgeColor = 'from-emerald-400 to-teal-500 text-slate-950';
    recommendation = 'Penguasaan konsep fisika dan kimia sangat solid. Selesaikan sisa misi untuk mencapai tingkat Peneliti Utama!';
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-auto text-white">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-lg">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Rapor Capaian Belajar</span>
              <h2 className="text-lg font-black text-white">Hasil Evaluasi Pembelajaran IPAS</h2>
            </div>
          </div>
          <button
            onClick={() => {
              labAudio.playClick();
              onClose();
            }}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-thin text-xs sm:text-sm">
          {/* Top Score Banner */}
          <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div>
              <div className="text-xs text-slate-400">Peneliti Muda:</div>
              <h3 className="text-xl font-black text-white">{student.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{student.grade} • {student.school}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-950 border border-cyan-800 rounded-full text-xs font-bold text-cyan-300">
                <span>{levelInfo.icon}</span>
                <span>Level {levelInfo.level} — {levelInfo.title}</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl text-center min-w-[140px] shadow-inner">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300 font-mono">
                {finalCompositeScore}
              </div>
              <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Skor Akhir / 100</div>
              <div className={`mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-gradient-to-r ${badgeColor}`}>
                {predicate}
              </div>
            </div>
          </div>

          {/* Breakdown Score Bars */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-3">
            <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider">Rincian Komponen Penilaian:</h4>

            <div className="space-y-2.5 text-xs">
              {/* Eksperimen */}
              <div>
                <div className="flex justify-between text-slate-300 font-semibold mb-1">
                  <span className="flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                    Praktikum Laboratorium (35%)
                  </span>
                  <span className="font-mono text-cyan-300">{expScore} / 100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${expScore}%` }} />
                </div>
              </div>

              {/* Kuis */}
              <div>
                <div className="flex justify-between text-slate-300 font-semibold mb-1">
                  <span className="flex items-center gap-1.5">
                    <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
                    Uji Pemahaman Soal (35%)
                  </span>
                  <span className="font-mono text-emerald-300">{quizScore} / 100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${quizScore}%` }} />
                </div>
              </div>

              {/* Misi */}
              <div>
                <div className="flex justify-between text-slate-300 font-semibold mb-1">
                  <span className="flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                    Mission Lab Tantangan (15%)
                  </span>
                  <span className="font-mono text-amber-300">{missionScore} / 100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${missionScore}%` }} />
                </div>
              </div>

              {/* Jurnal */}
              <div>
                <div className="flex justify-between text-slate-300 font-semibold mb-1">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                    Kelengkapan Jurnal Pengamatan (15%)
                  </span>
                  <span className="font-mono text-indigo-300">{journalScore} / 100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${journalScore}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Feedback & Recommendation */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl space-y-1 text-xs">
            <strong className="text-emerald-300 block font-bold">Catatan Pembimbing & Rekomendasi Belajar:</strong>
            <p className="text-slate-300 leading-relaxed">{recommendation}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              labAudio.playClick();
              window.print();
            }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Rapor</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                labAudio.playClick();
                onRetake();
              }}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Eksperimen</span>
            </button>
            <button
              onClick={() => {
                labAudio.playClick();
                onClose();
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
