import React, { useState } from 'react';
import { Experiment, Material } from '../types';
import { CHEMICAL_INDICATORS } from '../data/materials';
import { saveJournalEntry, addXP } from '../utils/storage';
import { labAudio } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  BookmarkCheck, 
  ArrowRight, 
  X, 
  Check, 
  RotateCcw,
  Flame,
  Snowflake,
  ShieldCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface ExperimentResultModalProps {
  experiment: Experiment;
  primaryMaterial: Material;
  secondaryMaterial?: Material;
  onClose: () => void;
  onStudentUpdated: () => void;
}

export const ExperimentResultModal: React.FC<ExperimentResultModalProps> = ({
  experiment,
  primaryMaterial,
  secondaryMaterial,
  onClose,
  onStudentUpdated,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([]);
  const [showScientificWhy, setShowScientificWhy] = useState(false);
  const [isJournalSaved, setIsJournalSaved] = useState(false);
  const [studentNotes, setStudentNotes] = useState('');
  const [xpAwardedNotification, setXpAwardedNotification] = useState<string | null>(null);

  const dq = experiment.diagnosticQuestion;
  const isAnswerCorrect = selectedAnswer === dq.correctOption;

  // Handle Diagnostic Question submission
  const handleCheckAnswer = () => {
    if (!selectedAnswer) return;
    setIsAnswerSubmitted(true);
    if (selectedAnswer === dq.correctOption) {
      labAudio.playSuccess();
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      const { didLevelUp, newLevel } = addXP(10, 'Jawaban Diagnostik Benar');
      setXpAwardedNotification('+10 XP untuk jawaban benar!');
      if (didLevelUp) labAudio.playLevelUp();
      onStudentUpdated();
    } else {
      labAudio.playError();
    }
  };

  // Toggle Indicator checkboxes
  const handleToggleIndicator = (indId: string) => {
    labAudio.playClick();
    setSelectedIndicators((prev) => 
      prev.includes(indId) ? prev.filter((id) => id !== indId) : [...prev, indId]
    );
  };

  // Save to Digital Journal
  const handleSaveJournal = () => {
    if (isJournalSaved) return;
    labAudio.playSuccess();
    confetti({ particleCount: 75, spread: 80, origin: { y: 0.7 } });

    saveJournalEntry({
      experimentId: experiment.id,
      experimentTitle: experiment.title,
      materialName: `${primaryMaterial.name}${secondaryMaterial ? ' + ' + secondaryMaterial.name : ''}`,
      treatment: experiment.treatment,
      initialState: experiment.initialState,
      finalState: experiment.finalState,
      observedChanges: experiment.summary,
      isNewSubstanceFormed: experiment.isNewSubstanceFormed,
      observedIndicators: selectedIndicators,
      userConclusion: `Eksperimen ${experiment.title} membuktikan terjadinya ${experiment.changeType === 'fisika' ? 'PERUBAHAN FISIKA' : 'PERUBAHAN KIMIA'}.`,
      changeType: experiment.changeType,
      studentNotes: studentNotes.trim() || undefined,
      scoreAwarded: 15,
    });

    const { didLevelUp } = addXP(15, 'Simpan Jurnal Praktikum');
    if (didLevelUp) labAudio.playLevelUp();
    setIsJournalSaved(true);
    setXpAwardedNotification('+15 XP Jurnal Berhasil Disimpan!');
    onStudentUpdated();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl my-auto text-white">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-lg ${
              experiment.category === 'fisika'
                ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
            }`}>
              {experiment.category === 'fisika' ? '🧊' : '🔥'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Hasil Pengamatan Laboratorium</span>
                <span className={`px-2 py-0.2 rounded-full font-extrabold text-[10px] uppercase border ${
                  experiment.changeType === 'fisika'
                    ? 'bg-sky-950 text-sky-300 border-sky-700'
                    : 'bg-rose-950 text-rose-300 border-rose-700'
                }`}>
                  {experiment.changeType === 'fisika' ? 'PERUBAHAN FISIKA' : 'PERUBAHAN KIMIA'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white">{experiment.title}</h2>
            </div>
          </div>

          <button
            onClick={() => {
              labAudio.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto scrollbar-thin text-xs sm:text-sm">
          {/* XP Banner if awarded */}
          {xpAwardedNotification && (
            <div className="bg-emerald-950/80 border border-emerald-500/50 p-3 rounded-2xl flex items-center justify-between text-emerald-200 font-bold animate-in zoom-in-95">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                {xpAwardedNotification}
              </span>
              <span className="text-xs bg-emerald-900 px-2 py-0.5 rounded-md text-emerald-100 font-mono">⭐ XP Ditambahkan</span>
            </div>
          )}

          {/* 1. HASIL PENGAMATAN MATRIX */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Tabel Parameter Pengamatan
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Wujud Awal</div>
                <div className="text-sm font-black text-slate-100 mt-1 capitalize">
                  {experiment.initialState}
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Wujud Akhir</div>
                <div className="text-sm font-black text-cyan-300 mt-1 capitalize">
                  {experiment.finalState}
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Terbentuk Zat Baru?</div>
                <div className={`text-sm font-black mt-1 ${experiment.isNewSubstanceFormed ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {experiment.isNewSubstanceFormed ? 'Ya (Senyawa Baru)' : 'Tidak Ada'}
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Dapat Dibalik?</div>
                <div className={`text-sm font-black mt-1 ${experiment.isReversible ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {experiment.isReversible ? 'Ya (Reversible)' : 'Tidak (Ireversibel)'}
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
              <strong className="text-white">Kesimpulan Pengamatan: </strong>
              {experiment.summary}
            </div>
          </div>

          {/* 2. FITUR "APA YANG TERJADI?" (DIAGNOSTIC QUESTION) */}
          <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-cyan-500/30 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-cyan-300 text-sm flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                Uji Analisis: Apa yang terjadi pada zat tersebut?
              </h3>
              <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800">
                +10 XP
              </span>
            </div>

            <p className="text-slate-200 font-semibold text-xs sm:text-sm">
              {dq.question}
            </p>

            {/* Choices */}
            <div className="space-y-2">
              {dq.options.map((opt) => {
                const isSelected = selectedAnswer === opt.id;
                let optStyle = 'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:bg-slate-850 hover:border-slate-600';

                if (isAnswerSubmitted) {
                  if (opt.id === dq.correctOption) {
                    optStyle = 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold';
                  } else if (isSelected && !isAnswerCorrect) {
                    optStyle = 'bg-rose-950 border-rose-500 text-rose-200 font-bold';
                  }
                } else if (isSelected) {
                  optStyle = 'bg-cyan-950 border-cyan-400 text-cyan-200 font-bold ring-1 ring-cyan-400';
                }

                return (
                  <div
                    key={opt.id}
                    onClick={() => {
                      if (isAnswerSubmitted && isAnswerCorrect) return;
                      labAudio.playClick();
                      setSelectedAnswer(opt.id);
                      if (isAnswerSubmitted) setIsAnswerSubmitted(false);
                    }}
                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${optStyle}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs shrink-0">
                      {opt.id}
                    </span>
                    <span className="text-xs sm:text-sm">{opt.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Submit / Retry Button & Feedback */}
            {!isAnswerSubmitted ? (
              <button
                onClick={handleCheckAnswer}
                disabled={!selectedAnswer}
                className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Periksa Jawaban Saya</span>
              </button>
            ) : (
              <div className={`p-4 rounded-xl border space-y-2 animate-in fade-in ${
                isAnswerCorrect 
                  ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200' 
                  : 'bg-rose-950/70 border-rose-500 text-rose-200'
              }`}>
                <div className="flex items-center gap-2 font-black text-sm">
                  {isAnswerCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>✅ BENAR SEKALI!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400" />
                      <span>❌ BELUM TEPAT.</span>
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed">
                  {isAnswerCorrect ? dq.explanationCorrect : dq.explanationWrong}
                </p>
                {!isAnswerCorrect && (
                  <button
                    onClick={() => {
                      labAudio.playClick();
                      setIsAnswerSubmitted(false);
                    }}
                    className="mt-2 text-xs font-bold text-rose-300 underline hover:text-white flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Coba Jawab Ulang
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 3. FITUR "TEMUKAN BUKTI REAKSI" (INDIKATOR KIMIA) */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                <span>🔍</span>
                <span>Temukan Bukti Reaksi (Indikator Pengamatan)</span>
              </h3>
              <span className="text-[10px] text-slate-400">Pilih semua yang kamu amati</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CHEMICAL_INDICATORS.map((ind) => {
                const isSelected = selectedIndicators.includes(ind.id);
                const isExpected = experiment.indicators.includes(ind.id);

                return (
                  <div
                    key={ind.id}
                    onClick={() => handleToggleIndicator(ind.id)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer select-none transition-all ${
                      isSelected
                        ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-base">{ind.icon}</span>
                    <span className="text-xs font-semibold leading-tight">{ind.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. PENJELASAN ILMIAH ("MENGAPA HAL INI TERJADI?") */}
          <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950">
            <button
              onClick={() => {
                labAudio.playClick();
                setShowScientificWhy(!showScientificWhy);
              }}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-900 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-indigo-300">🔎 MENGAPA HAL INI TERJADI?</h4>
                  <p className="text-[11px] text-slate-400">Penjelasan ilmiah mendalam materi IPAS Kelas X</p>
                </div>
              </div>
              {showScientificWhy ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </button>

            {showScientificWhy && (
              <div className="p-4 pt-0 space-y-3 text-xs border-t border-slate-800/80 animate-in fade-in">
                <div className="space-y-1 bg-slate-900/80 p-3 rounded-xl">
                  <strong className="text-cyan-300 block">1. Apa yang terjadi?</strong>
                  <p className="text-slate-300 leading-relaxed">{experiment.scientificExplanation.whatHappened}</p>
                </div>

                <div className="space-y-1 bg-slate-900/80 p-3 rounded-xl">
                  <strong className="text-cyan-300 block">2. Mengapa terjadi secara molekuler?</strong>
                  <p className="text-slate-300 leading-relaxed">{experiment.scientificExplanation.whyHappened}</p>
                  <div className="mt-1 font-mono text-[11px] text-amber-300 bg-slate-950 p-1.5 rounded border border-slate-800">
                    Persamaan/Mekanisme: {experiment.scientificExplanation.molecularDetail}
                  </div>
                </div>

                <div className="space-y-1 bg-slate-900/80 p-3 rounded-xl">
                  <strong className="text-cyan-300 block">3. Apa buktinya?</strong>
                  <p className="text-slate-300 leading-relaxed">{experiment.scientificExplanation.evidence}</p>
                </div>

                <div className="space-y-1 bg-slate-900/80 p-3 rounded-xl">
                  <strong className="text-cyan-300 block">4. Mengapa termasuk {experiment.changeType === 'fisika' ? 'Fisika' : 'Kimia'}?</strong>
                  <p className="text-slate-300 leading-relaxed">{experiment.scientificExplanation.classificationReason}</p>
                </div>
              </div>
            )}
          </div>

          {/* 5. JURNAL EKSPERIMEN LEMBAR PENGAMATAN DIGITAL */}
          <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-emerald-300 text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                Lembar Catatan Jurnal Praktikum Siswa
              </h3>
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                +15 XP
              </span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">
                Catatan / Refleksi Pribadi Siswa (Opsional):
              </label>
              <textarea
                value={studentNotes}
                onChange={(e) => setStudentNotes(e.target.value)}
                placeholder="Tuliskan hal menarik yang kamu amati atau pertanyaan untuk guru..."
                className="w-full h-16 bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <button
              onClick={handleSaveJournal}
              disabled={isJournalSaved}
              className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
                isJournalSaved
                  ? 'bg-emerald-900/70 text-emerald-200 border border-emerald-600'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white'
              }`}
            >
              {isJournalSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Jurnal Tersimpan di Buku Praktikum</span>
                </>
              ) : (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  <span>💾 SIMPAN HASIL EKSPERIMEN KE JURNAL (+15 XP)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Eksperimen: <strong className="text-white">{experiment.title}</strong>
          </span>
          <button
            onClick={() => {
              labAudio.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
          >
            Tutup & Lanjutkan Lab
          </button>
        </div>
      </div>
    </div>
  );
};
