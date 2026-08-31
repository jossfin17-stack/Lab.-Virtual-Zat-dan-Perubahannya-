import React, { useState, useEffect } from 'react';
import { ChangeType } from '../types';
import { labAudio } from '../utils/audio';
import { addXP, updateActiveStudent } from '../utils/storage';
import confetti from 'canvas-confetti';
import { 
  Layers, 
  Sparkles, 
  RotateCcw, 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  Flame, 
  Snowflake, 
  Clock, 
  Zap,
  ArrowRight
} from 'lucide-react';

interface SortingCard {
  id: string;
  name: string;
  emoji: string;
  description: string;
  correctCategory: ChangeType;
  hint: string;
}

const SORTING_CARDS: SortingCard[] = [
  { id: 'sc1', name: 'Es Batu Mencair', emoji: '🧊', description: 'Es padat berubah menjadi air cair di suhu ruang', correctCategory: 'fisika', hint: 'Hanya perubahan wujud H₂O, tidak ada zat baru.' },
  { id: 'sc2', name: 'Kertas Dibakar Jadi Abu', emoji: '📄', description: 'Kertas tersulut api menghasilkan abu hitam dan gas CO₂', correctCategory: 'kimia', hint: 'Terbentuk senyawa karbon baru dan tidak bisa kembali jadi kertas.' },
  { id: 'sc3', name: 'Paku Besi Berkarat', emoji: '🔩', description: 'Besi mengilap berubah kecokelatan rapuh setelah kena hujan', correctCategory: 'kimia', hint: 'Oksidasi menghasilkan senyawa karat Fe₂O₃.' },
  { id: 'sc4', name: 'Air Mendidih Beruap', emoji: '💧', description: 'Air dipanaskan hingga 100°C menghasilkan uap air', correctCategory: 'fisika', hint: 'Uap air jika diembunkan akan menjadi air cair kembali.' },
  { id: 'sc5', name: 'Kayu Terbakar Menjadi Arang', emoji: '🪵', description: 'Kayu api unggun menyisakan arang dan abu', correctCategory: 'kimia', hint: 'Terjadi reaksi pembakaran (pirolisis).' },
  { id: 'sc6', name: 'Gula Larut dalam Teh Hangat', emoji: '🍬', description: 'Gula pasir larut sempurna tanpa endapan', correctCategory: 'fisika', hint: 'Rasa manis tetap ada dan molekul gula tidak terurai.' },
  { id: 'sc7', name: 'Kapur Barus Menyublim', emoji: '🌸', description: 'Kamfer padat mengecil dan menghilang jadi gas wangi', correctCategory: 'fisika', hint: 'Perubahan wujud padat ke gas secara langsung.' },
  { id: 'sc8', name: 'Telur Digoreng Mata Sapi', emoji: '🍳', description: 'Putih telur bening mengeras menjadi putih padat', correctCategory: 'kimia', hint: 'Koagulasi dan denaturasi ikatan protein albumin.' },
  { id: 'sc9', name: 'Susu Menjadi Masam / Basi', emoji: '🥛', description: 'Susu mengeluarkan bau asam dan menggumpal', correctCategory: 'kimia', hint: 'Bakteri mengubah laktosa menjadi asam laktat baru.' },
  { id: 'sc10', name: 'Kaca Jendela Pecah', emoji: '🪟', description: 'Kaca retak dan hancur berkeping-keping', correctCategory: 'fisika', hint: 'Hanya ukuran dan bentuk fisik kaca yang berubah.' },
  { id: 'sc11', name: 'Petasan Meledak Menyala', emoji: '🎆', description: 'Bubuk mesiu meledak dengan kilatan cahaya dan bunyi', correctCategory: 'kimia', hint: 'Reaksi redoks pelepasan energi gas dan cahaya.' },
  { id: 'sc12', name: 'Beras Ditumbuk Jadi Tepung', emoji: '🌾', description: 'Butiran beras dihancurkan menjadi serbuk halus', correctCategory: 'fisika', hint: 'Hanya kehalusan butiran yang berubah.' },
  { id: 'sc13', name: 'Daun Menguning dan Membusuk', emoji: '🍂', description: 'Klorofil terurai dan daun terdekomposisi', correctCategory: 'kimia', hint: 'Dekomposisi biokimia zat organik.' },
  { id: 'sc14', name: 'Lilin Parafin Meleleh', emoji: '🕯️', description: 'Batang lilin melunak dan mencair saat kena panas', correctCategory: 'fisika', hint: 'Cairan parafin akan membeku kembali saat dingin.' },
];

interface DragDropGameViewProps {
  onStudentUpdated: () => void;
}

export const DragDropGameView: React.FC<DragDropGameViewProps> = ({ onStudentUpdated }) => {
  const [cards, setCards] = useState<SortingCard[]>([...SORTING_CARDS]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [sortedResults, setSortedResults] = useState<{ card: SortingCard; isCorrect: boolean; chosen: ChangeType }[]>([]);

  const activeCard = cards[currentCardIndex];

  const handleClassify = (chosenType: ChangeType) => {
    if (!activeCard || isGameOver) return;

    const isCorrect = activeCard.correctCategory === chosenType;

    if (isCorrect) {
      labAudio.playSuccess();
      const points = 10 * (1 + Math.floor(streak / 3));
      setScore((s) => s + points);
      setStreak((st) => {
        const next = st + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });
      setFeedback({
        isCorrect: true,
        text: `✅ Tepat! ${activeCard.name} adalah ${chosenType === 'fisika' ? 'Perubahan Fisika' : 'Perubahan Kimia'}. ${activeCard.hint}`,
      });
    } else {
      labAudio.playError();
      setStreak(0);
      setFeedback({
        isCorrect: false,
        text: `❌ Kurang tepat! ${activeCard.name} sebenarnya adalah ${activeCard.correctCategory === 'fisika' ? 'Perubahan Fisika' : 'Perubahan Kimia'}. ${activeCard.hint}`,
      });
    }

    setSortedResults((prev) => [...prev, { card: activeCard, isCorrect, chosen: chosenType }]);

    // Move to next card
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex((c) => c + 1);
    } else {
      // Game Over
      setIsGameOver(true);
      labAudio.playLevelUp();
      confetti({ particleCount: 100, spread: 80 });

      // Award XP
      const finalXP = Math.round(score / 4);
      addXP(finalXP, 'Game Klasifikasi Perubahan Zat');
      updateActiveStudent((prev) => ({
        ...prev,
        dragDropHighScore: Math.max(prev.dragDropHighScore, score),
      }));
      onStudentUpdated();
    }
  };

  const handleRestart = () => {
    labAudio.playClick();
    setCards([...SORTING_CARDS].sort(() => Math.random() - 0.5));
    setCurrentCardIndex(0);
    setScore(0);
    setStreak(0);
    setFeedback(null);
    setIsGameOver(false);
    setSortedResults([]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950/40 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wide mb-2">
            <Layers className="w-3.5 h-3.5" />
            Game Interaktif Cepat
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            🗂️ KELOMPOKKAN PERUBAHAN ZAT
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
            Klasifikasikan setiap kartu peristiwa kehidupan sehari-hari ke dalam kotak <strong>PERUBAHAN FISIKA</strong> atau <strong>PERUBAHAN KIMIA</strong> secepat dan setepat mungkin!
          </p>
        </div>

        {/* HUD Score & Streak */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-center min-w-[90px]">
            <div className="text-2xl font-black text-amber-400 font-mono">{score}</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Skor Poin</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-center min-w-[90px]">
            <div className="text-2xl font-black text-cyan-400 font-mono flex items-center justify-center gap-1">
              <Zap className="w-4 h-4 fill-current text-cyan-400" />
              {streak}x
            </div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Combo Streak</div>
          </div>
        </div>
      </div>

      {!isGameOver && activeCard ? (
        <div className="space-y-6">
          {/* Progress bar */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Kemajuan Klasifikasi: Kartu {currentCardIndex + 1} dari {cards.length}</span>
            <span className="font-mono font-bold text-cyan-300">{Math.round(((currentCardIndex + 1) / cards.length) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Active Card Showcase */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 border-2 border-indigo-500/40 rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="text-6xl sm:text-7xl mb-2">{activeCard.emoji}</div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{activeCard.name}</h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
              "{activeCard.description}"
            </p>
          </div>

          {/* TWO TARGET BINS: FISIKA VS KIMIA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* FISIKA BUTTON */}
            <button
              onClick={() => handleClassify('fisika')}
              className="group p-6 rounded-3xl bg-gradient-to-br from-sky-950/80 via-slate-900 to-sky-950/60 border-2 border-sky-500/40 hover:border-sky-400 text-left transition-all hover:scale-[1.02] active:scale-98 shadow-xl hover:shadow-sky-500/20"
              id="btn-sort-fisika"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-2xl border border-sky-500/40 group-hover:rotate-12 transition-transform">
                    <Snowflake className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-sky-400">PILIHAN 1</span>
                    <h3 className="text-xl font-black text-white">🧊 PERUBAHAN FISIKA</h3>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-sky-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-slate-300 mt-3">
                Tidak ada zat baru, perubahan wujud/bentuk, bersifat bolak-balik (reversible).
              </p>
            </button>

            {/* KIMIA BUTTON */}
            <button
              onClick={() => handleClassify('kimia')}
              className="group p-6 rounded-3xl bg-gradient-to-br from-rose-950/80 via-slate-900 to-rose-950/60 border-2 border-rose-500/40 hover:border-rose-400 text-left transition-all hover:scale-[1.02] active:scale-98 shadow-xl hover:shadow-rose-500/20"
              id="btn-sort-kimia"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center text-2xl border border-rose-500/40 group-hover:rotate-12 transition-transform">
                    <Flame className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400">PILIHAN 2</span>
                    <h3 className="text-xl font-black text-white">🔥 PERUBAHAN KIMIA</h3>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-rose-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-xs text-slate-300 mt-3">
                Membentuk zat baru, reaksi kimia, terjadi gas/endapan/warna, bersifat permanen.
              </p>
            </button>
          </div>

          {/* Feedback banner */}
          {feedback && (
            <div className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed animate-in fade-in ${
              feedback.isCorrect
                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                : 'bg-rose-950/80 border-rose-500 text-rose-200'
            }`}>
              {feedback.text}
            </div>
          )}
        </div>
      ) : (
        /* GAME OVER SUMMARY */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-3xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-4xl mx-auto shadow-inner">
            🏆
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Permainan Selesai!</span>
            <h2 className="text-3xl font-black text-white mt-1">Hasil Klasifikasi Perubahan Zat</h2>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-amber-400 font-mono">{score}</div>
              <div className="text-xs text-slate-400 mt-0.5">Total Skor</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-emerald-400 font-mono">
                {sortedResults.filter((r) => r.isCorrect).length}/{cards.length}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Akurasi Tepat</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-cyan-400 font-mono">{maxStreak}x</div>
              <div className="text-xs text-slate-400 mt-0.5">Streak Tertinggi</div>
            </div>
          </div>

          {/* Summary Table */}
          <div className="text-left max-h-60 overflow-y-auto space-y-1.5 p-2 bg-slate-950 rounded-2xl border border-slate-800 scrollbar-thin">
            {sortedResults.map((res, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-xl border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span>{res.card.emoji}</span>
                  <span className="font-bold text-slate-200">{res.card.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    res.card.correctCategory === 'fisika' ? 'text-sky-300 bg-sky-950' : 'text-rose-300 bg-rose-950'
                  }`}>
                    {res.card.correctCategory}
                  </span>
                  {res.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 hover:from-indigo-400 hover:to-emerald-400 text-slate-950 font-black text-sm shadow-xl flex items-center justify-center gap-2 mx-auto transition-all hover:scale-105"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mainkan Lagi untuk Skor Lebih Tinggi</span>
          </button>
        </div>
      )}
    </div>
  );
};
