import React, { useState } from 'react';
import { labAudio } from '../utils/audio';
import { 
  Scale, 
  Snowflake, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Sparkles, 
  Atom, 
  Zap,
  Layers,
  ArrowRight
} from 'lucide-react';

export const ComparisonView: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<'fisika' | 'kimia'>('fisika');

  const comparisonData = [
    {
      aspect: 'Definisi Konsep',
      fisika: 'Perubahan materi yang hanya mengubah bentuk, wujud, atau ukuran fisik tanpa mengubah komposisi kimia zat.',
      kimia: 'Perubahan materi yang menghasilkan zat jenis baru dengan sifat kimia yang berbeda melalui pemutusan/pembentukan ikatan.',
    },
    {
      aspect: 'Pembentukan Zat Baru',
      fisika: '❌ TIDAK terbentuk zat baru (susunan molekul tetap sama, misal H₂O tetap H₂O).',
      kimia: '✅ TERBENTUK zat jenis baru (susunan atom/molekul berubah menjadi senyawa baru).',
    },
    {
      aspect: 'Sifat Zat Sebelum & Sesudah',
      fisika: 'Sifat kimia zat awal tetap dipertahankan (misal gula yang dilarutkan tetap berasa manis).',
      kimia: 'Sifat zat hasil reaksi berbeda total dari zat asalnya (misal abu hasil bakar tidak bisa terbakar lagi).',
    },
    {
      aspect: 'Reversibilitas (Sifat Bolak-Balik)',
      fisika: 'Bersifat REVERSIBLE (dapat dikembalikan ke keadaan semula dengan cara fisis mudah).',
      kimia: 'Bersifat IRREVERSIBLE (umumnya permanen dan sukar/tidak dapat dikembalikan secara fisis).',
    },
    {
      aspect: 'Tanda & Indikator Pengamatan',
      fisika: 'Perubahan wujud (mencair, membeku, menguap, menyublim), perubahan ukuran, perubahan volume.',
      kimia: 'Terbentuk gas (buih), terbentuk endapan padat, perubahan warna drastis, perubahan suhu, muncul cahaya/bau.',
    },
    {
      aspect: 'Contoh di Sekitar Kita',
      fisika: 'Es mencair, air membeku, pelarutan gula/garam, kapur barus menyublim, memotong kertas, pelelehan lilin.',
      kimia: 'Besi berkarat, kayu dibakar, telur digoreng, peragian tape, petasan meledak, susu basi, fotosintesis.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950/40 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wide mb-2">
            <Scale className="w-3.5 h-3.5" />
            Matriks & Konsep Teori IPAS
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            ⚖️ PERBANDINGAN: PERUBAHAN FISIKA VS PERUBAHAN KIMIA
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Pahami perbedaan mendasar antara kedua jenis perubahan materi melalui tabel komparasi interaktif dan demonstrasi visual molekuler.
          </p>
        </div>
      </div>

      {/* Interactive Micro-Demonstration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fisika Demo */}
        <div 
          onClick={() => {
            labAudio.playClick();
            setActiveDemo('fisika');
          }}
          className={`rounded-3xl p-6 border transition-all cursor-pointer ${
            activeDemo === 'fisika'
              ? 'bg-gradient-to-b from-sky-950/80 to-slate-900 border-sky-400 ring-2 ring-sky-400/30 shadow-xl'
              : 'bg-slate-900/60 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/40 flex items-center justify-center text-2xl">
                <Snowflake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-extrabold text-sky-400">Prinsip Fisika</span>
                <h3 className="text-xl font-black text-white">🧊 Perubahan Fisika</h3>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 bg-sky-950 border border-sky-800 text-sky-300 font-bold rounded-full">
              H₂O(s) ⇄ H₂O(l)
            </span>
          </div>

          <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-around text-center">
            <div>
              <div className="text-3xl mb-1">🧊</div>
              <div className="text-xs font-bold text-slate-200">Es Padat</div>
              <div className="text-[10px] text-slate-400">Kisi Kristal Rapat</div>
            </div>
            <div className="text-sky-400 flex flex-col items-center">
              <span className="text-[10px] font-bold">+ Panas (Menyerap Kalor)</span>
              <span className="text-xl">⇄</span>
              <span className="text-[10px] font-bold">- Panas (Melepas Kalor)</span>
            </div>
            <div>
              <div className="text-3xl mb-1">💧</div>
              <div className="text-xs font-bold text-slate-200">Air Cair</div>
              <div className="text-[10px] text-slate-400">Molekul Bebas Mengalir</div>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-300 leading-relaxed">
            Molekul tetap terdiri dari 2 atom Hidrogen dan 1 atom Oksigen (<strong className="text-sky-300">H₂O</strong>). Jarak antarmolekul berubah, namun rumus kimianya sama sekali tidak berubah.
          </p>
        </div>

        {/* Kimia Demo */}
        <div 
          onClick={() => {
            labAudio.playClick();
            setActiveDemo('kimia');
          }}
          className={`rounded-3xl p-6 border transition-all cursor-pointer ${
            activeDemo === 'kimia'
              ? 'bg-gradient-to-b from-rose-950/80 to-slate-900 border-rose-400 ring-2 ring-rose-400/30 shadow-xl'
              : 'bg-slate-900/60 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center text-2xl">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-extrabold text-rose-400">Prinsip Kimia</span>
                <h3 className="text-xl font-black text-white">🔥 Perubahan Kimia</h3>
              </div>
            </div>
            <span className="text-xs px-2.5 py-1 bg-rose-950 border border-rose-800 text-rose-300 font-bold rounded-full">
              Reaksi Reaktan → Produk
            </span>
          </div>

          <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-around text-center">
            <div>
              <div className="text-3xl mb-1">📄</div>
              <div className="text-xs font-bold text-slate-200">Kertas (Selulosa)</div>
              <div className="text-[10px] text-slate-400">(C₆H₁₀O₅)ₙ</div>
            </div>
            <div className="text-rose-400 flex flex-col items-center">
              <span className="text-[10px] font-bold">+ O₂ & Api (Oksidasi)</span>
              <span className="text-xl">➔</span>
              <span className="text-[10px] font-bold">Permanen (Searah)</span>
            </div>
            <div>
              <div className="text-3xl mb-1">🖤</div>
              <div className="text-xs font-bold text-slate-200">Abu & Gas CO₂</div>
              <div className="text-[10px] text-slate-400">Senyawa Baru</div>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-300 leading-relaxed">
            Ikatan kimia terputus dan terbentuk ikatan baru. Abu karbon dan gas CO₂ yang dilepaskan <strong className="text-rose-300">TIDAK BISA</strong> disatukan kembali menjadi kertas semula.
          </p>
        </div>
      </div>

      {/* Full Comparison Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-extrabold text-base text-white flex items-center gap-2">
            <Atom className="w-5 h-5 text-indigo-400" />
            Tabel Komparasi Karakteristik Lengkap
          </h3>
          <span className="text-xs text-slate-400">Standar IPAS SMK/SMA Kelas X</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-950 text-slate-300 border-b border-slate-800 text-[11px] uppercase tracking-wider font-bold">
                <th className="p-4 w-1/4">Aspek Perbandingan</th>
                <th className="p-4 w-3/8 text-sky-400 bg-sky-950/30">🧊 PERUBAHAN FISIKA</th>
                <th className="p-4 w-3/8 text-rose-400 bg-rose-950/30">🔥 PERUBAHAN KIMIA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-slate-200 bg-slate-950/40">
                    {row.aspect}
                  </td>
                  <td className="p-4 text-slate-300 bg-sky-950/10 leading-relaxed">
                    {row.fisika}
                  </td>
                  <td className="p-4 text-slate-300 bg-rose-950/10 leading-relaxed">
                    {row.kimia}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
