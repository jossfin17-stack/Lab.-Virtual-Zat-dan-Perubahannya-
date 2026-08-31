import React from 'react';
import { labAudio } from '../utils/audio';
import { 
  FlaskConical, 
  Sparkles, 
  Trophy, 
  BrainCircuit, 
  Layers, 
  Scale, 
  BookOpen, 
  ArrowRight, 
  Flame, 
  Snowflake, 
  CheckCircle, 
  GraduationCap, 
  School,
  Play,
  Atom,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';

interface HomeViewProps {
  onStartLab: (filterCategory?: 'fisika' | 'kimia') => void;
  onOpenTab: (tab: string) => void;
  completedExpCount: number;
  totalExpCount: number;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onStartLab,
  onOpenTab,
  completedExpCount,
  totalExpCount,
}) => {
  const fisikaExamples = [
    { name: 'Es Mencair', desc: 'Padat → Cair akibat menyerap kalor' },
    { name: 'Air Membeku', desc: 'Cair → Padat akibat pelepasan kalor' },
    { name: 'Air Menguap', desc: 'Cair → Gas pada titik didih 100°C' },
    { name: 'Uap Mengembun', desc: 'Gas → Cair saat menyentuh kaca dingin' },
    { name: 'Kapur Barus Menyublim', desc: 'Padat → Langsung menjadi gas' },
    { name: 'Gula Larut dalam Air', desc: 'Campuran homogen tanpa ikatan kimia baru' },
    { name: 'Kertas Dipotong', desc: 'Perubahan bentuk & ukuran fisik semata' },
    { name: 'Lilin Meleleh', desc: 'Parafin meleleh dan memadat kembali saat dingin' },
  ];

  const kimiaExamples = [
    { name: 'Kertas Terbakar', desc: 'Oksidasi menghasilkan abu karbon & gas CO₂' },
    { name: 'Besi Berkarat', desc: 'Korosi dengan O₂ dan air membentuk Fe₂O₃' },
    { name: 'Telur Dimasak', desc: 'Denaturasi & koagulasi permanen protein' },
    { name: 'Kayu Dibakar', desc: 'Pirolisis menghasilkan arang, abu, & kalor' },
    { name: 'Cuka + Soda Kue', desc: 'Reaksi asam-basa menghasilkan gas CO₂' },
    { name: 'Pembusukan Apel', desc: 'Oksidasi enzimatis membentuk melanin cokelat' },
    { name: 'Susu Menggumpal', desc: 'Koagulasi asam membentuk endapan kasein' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 border border-slate-700/80 shadow-2xl p-6 sm:p-10 text-center sm:text-left">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-wide uppercase mb-4 shadow-sm">
            <Atom className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            Media Pembelajaran IPAS SMK/SMA Kelas X
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            🔬 LABORATORIUM VIRTUAL
            <span className="block mt-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              SIMULATOR PERUBAHAN ZAT
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            “Eksperimen virtual untuk memahami perubahan fisika dan kimia melalui simulasi 2.5D interaktif, pengamatan bukti reaksi, dan penarikan kesimpulan ilmiah mandiri.”
          </p>

          {/* Quick Progress Callout */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                labAudio.playClick();
                onStartLab();
              }}
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-black text-base shadow-xl shadow-cyan-500/25 transition-all hover:scale-105 active:scale-95 group"
              id="btn-mulai-laboratorium-hero"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>MULAI LABORATORIUM</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                labAudio.playClick();
                onOpenTab('quiz');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700 text-slate-200 font-bold text-sm hover:border-slate-600 transition-all"
            >
              <BrainCircuit className="w-4 h-4 text-emerald-400" />
              <span>Uji Pemahaman (30 Soal)</span>
            </button>

            <button
              onClick={() => {
                labAudio.playClick();
                onOpenTab('sortgame');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700 text-slate-200 font-bold text-sm hover:border-slate-600 transition-all"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Game Klasifikasi</span>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-cyan-400" />
              {completedExpCount} dari {totalExpCount} Eksperimen Selesai
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              100% Aman & Terstandarisasi Kurikulum IPAS
            </span>
          </div>
        </div>
      </div>

      {/* DUAL SHOWCASE CARDS: PERUBAHAN FISIKA VS KIMIA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CARD 1: PERUBAHAN FISIKA */}
        <div className="group rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-sky-950/40 border border-sky-500/30 hover:border-sky-400/60 p-6 sm:p-8 transition-all shadow-xl hover:shadow-sky-500/10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-400 shadow-inner">
                <Snowflake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Kategori 1</span>
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  🧊 PERUBAHAN FISIKA
                </h2>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 bg-sky-950 border border-sky-800 text-sky-300 font-semibold rounded-full">
              Reversible
            </span>
          </div>

          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Perubahan materi yang <strong className="text-sky-300 font-bold">TIDAK menghasilkan zat baru</strong>. Hanya terjadi perubahan wujud, bentuk, ukuran, atau fase materi, dan zat dapat dikembalikan ke keadaan awal.
          </p>

          {/* List of Examples */}
          <div className="mt-6 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contoh Eksperimen di Lab:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {fisikaExamples.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl p-2.5 transition-colors"
                >
                  <div className="text-xs font-bold text-sky-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => {
              labAudio.playClick();
              onStartLab('fisika');
            }}
            className="mt-6 w-full py-3 px-4 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-200 font-bold text-xs flex items-center justify-center gap-2 transition-all group-hover:border-sky-400"
          >
            <span>Uji Eksperimen Fisika di Lab</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* CARD 2: PERUBAHAN KIMIA */}
        <div className="group rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-rose-950/40 border border-rose-500/30 hover:border-rose-400/60 p-6 sm:p-8 transition-all shadow-xl hover:shadow-rose-500/10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 shadow-inner">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Kategori 2</span>
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  🔥 PERUBAHAN KIMIA
                </h2>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 bg-rose-950 border border-rose-800 text-rose-300 font-semibold rounded-full">
              Zat Baru (Irreversible)
            </span>
          </div>

          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Perubahan materi yang <strong className="text-rose-300 font-bold">MENGHASILKAN ZAT JENIS BARU</strong> dengan sifat kimia berbeda melalui reaksi kimia, pelepasan gas, perubahan warna, endapan, atau pelepasan energi.
          </p>

          {/* List of Examples */}
          <div className="mt-6 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contoh Eksperimen di Lab:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {kimiaExamples.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl p-2.5 transition-colors"
                >
                  <div className="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => {
              labAudio.playClick();
              onStartLab('kimia');
            }}
            className="mt-6 w-full py-3 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 font-bold text-xs flex items-center justify-center gap-2 transition-all group-hover:border-rose-400"
          >
            <span>Uji Eksperimen Kimia di Lab</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Feature Grid / Learning Modules */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-slate-200 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          Fitur & Ruang Belajar Eksploratif
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card: Mission Lab */}
          <div 
            onClick={() => {
              labAudio.playClick();
              onOpenTab('missions');
            }}
            className="bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:-translate-y-1 shadow-lg group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
              <Trophy className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Mission Lab</h4>
            <p className="text-xs text-slate-400 mt-1">Selesaikan 8 misi tantangan untuk mengumpulkan XP dan naik level.</p>
            <div className="mt-3 text-xs font-semibold text-amber-400 flex items-center gap-1">
              Buka Misi <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Lab Bebas */}
          <div 
            onClick={() => {
              labAudio.playClick();
              onOpenTab('freelab');
            }}
            className="bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:-translate-y-1 shadow-lg group"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Lab Bebas (Sandbox)</h4>
            <p className="text-xs text-slate-400 mt-1">Kombinasikan bahan dan perlakuan apa saja sesuka hatimu!</p>
            <div className="mt-3 text-xs font-semibold text-cyan-400 flex items-center gap-1">
              Mulai Sandbox <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Fisika vs Kimia */}
          <div 
            onClick={() => {
              labAudio.playClick();
              onOpenTab('comparison');
            }}
            className="bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:-translate-y-1 shadow-lg group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
              <Scale className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Fisika vs Kimia</h4>
            <p className="text-xs text-slate-400 mt-1">Tabel matriks perbedaan konseptual, karakteristik, dan demonstrasi.</p>
            <div className="mt-3 text-xs font-semibold text-indigo-400 flex items-center gap-1">
              Pelajari Konsep <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card: Jurnal Pengamatan */}
          <div 
            onClick={() => {
              labAudio.playClick();
              onOpenTab('journal');
            }}
            className="bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:-translate-y-1 shadow-lg group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-base">Jurnal Eksperimen</h4>
            <p className="text-xs text-slate-400 mt-1">Buku catatan hasil pengamatan digital dan unduh laporan praktikum.</p>
            <div className="mt-3 text-xs font-semibold text-emerald-400 flex items-center gap-1">
              Buka Jurnal <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
