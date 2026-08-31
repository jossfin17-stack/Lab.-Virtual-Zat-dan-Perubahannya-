import React, { useState, useEffect } from 'react';
import { QuizQuestion, StudentProfile, QuestionType, Difficulty } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { recordQuizAnswer, addXP } from '../utils/storage';
import { labAudio } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  BrainCircuit, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  HelpCircle, 
  RotateCcw, 
  Clock, 
  Filter, 
  ArrowRight, 
  ArrowLeft,
  Award,
  Check,
  Zap,
  ListOrdered,
  Layers
} from 'lucide-react';

interface QuizViewProps {
  student: StudentProfile;
  onStudentUpdated: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  student,
  onStudentUpdated,
}) => {
  const [filterType, setFilterType] = useState<'all' | QuestionType>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | Difficulty>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [textInput, setTextInput] = useState('');
  const [matchingPairs, setMatchingPairs] = useState<Record<string, string>>({});
  const [isExamMode, setIsExamMode] = useState(false);
  const [examTimeLeft, setExamTimeLeft] = useState(900); // 15 mins
  const [isExamFinished, setIsExamFinished] = useState(false);

  // Filtered Questions
  const filteredQuestions = QUIZ_QUESTIONS.filter((q) => {
    const matchesType = filterType === 'all' || q.type === filterType;
    const matchesDiff = filterDifficulty === 'all' || q.difficulty === filterDifficulty;
    return matchesType && matchesDiff;
  });

  const activeQuestion: QuizQuestion | undefined = filteredQuestions[currentIndex] || filteredQuestions[0];

  // Exam timer
  useEffect(() => {
    if (!isExamMode || isExamFinished) return;
    const timer = setInterval(() => {
      setExamTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isExamMode, isExamFinished]);

  const finishExam = () => {
    setIsExamFinished(true);
    labAudio.playLevelUp();
    confetti({ particleCount: 100, spread: 80 });
  };

  const handleSelectOption = (opt: string) => {
    if (!activeQuestion || checkedQuestions[activeQuestion.id]) return;
    labAudio.playClick();
    setUserAnswers((prev) => ({ ...prev, [activeQuestion.id]: opt }));
  };

  const handleCheckAnswer = () => {
    if (!activeQuestion) return;

    let ans = userAnswers[activeQuestion.id];
    if (activeQuestion.type === 'isian' || activeQuestion.type === 'isian_singkat') {
      ans = textInput.trim();
    } else if (activeQuestion.type === 'menjodohkan') {
      ans = matchingPairs;
    }

    if (!ans && typeof ans !== 'boolean') return;

    let isCorrect = false;

    if (activeQuestion.type === 'pilihan_ganda' || activeQuestion.type === 'benar_salah') {
      isCorrect = String(ans).trim() === String(activeQuestion.correctAnswer).trim();
    } else if (activeQuestion.type === 'isian' || activeQuestion.type === 'isian_singkat') {
      const userText = String(ans).toLowerCase().trim();
      const expected = String(activeQuestion.correctAnswer).toLowerCase().trim();
      const keywords = activeQuestion.acceptableKeywords?.map((k) => k.toLowerCase().trim()) || [];
      isCorrect = userText === expected || keywords.some((k) => userText.includes(k) || k.includes(userText));
    } else if (activeQuestion.type === 'menjodohkan') {
      if (activeQuestion.pairs) {
        isCorrect = activeQuestion.pairs.every((p) => matchingPairs[p.left] === p.right);
      } else if (typeof activeQuestion.correctAnswer === 'object') {
        const expected = activeQuestion.correctAnswer as Record<string, string>;
        isCorrect = Object.keys(expected).every((k) => matchingPairs[k] === expected[k]);
      }
    } else if (activeQuestion.type === 'klasifikasi') {
      isCorrect = String(ans).toLowerCase() === String(activeQuestion.correctAnswer).toLowerCase();
    }

    if (isCorrect) {
      labAudio.playSuccess();
      const { didLevelUp } = addXP(5, 'Menjawab Kuis IPAS');
      if (didLevelUp) labAudio.playLevelUp();
    } else {
      labAudio.playError();
    }

    setCheckedQuestions((prev) => ({ ...prev, [activeQuestion.id]: true }));
    recordQuizAnswer(activeQuestion.id, isCorrect, ans);
    onStudentUpdated();
  };

  const handleNext = () => {
    labAudio.playClick();
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((c) => c + 1);
      setTextInput('');
      setMatchingPairs({});
    }
  };

  const handlePrev = () => {
    labAudio.playClick();
    if (currentIndex > 0) {
      setCurrentIndex((c) => c - 1);
      setTextInput('');
      setMatchingPairs({});
    }
  };

  const handleRestartQuiz = () => {
    labAudio.playClick();
    setUserAnswers({});
    setCheckedQuestions({});
    setTextInput('');
    setMatchingPairs({});
    setCurrentIndex(0);
    setIsExamMode(false);
    setIsExamFinished(false);
    setExamTimeLeft(900);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const totalAnswered = Object.keys(checkedQuestions).length;
  const totalCorrect = Object.keys(checkedQuestions).filter((id) => {
    const ans = student.quizAnswers[id];
    return typeof ans === 'boolean' ? ans : ans?.isCorrect;
  }).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950/40 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wide mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            Evaluasi Pemahaman Konsep IPAS
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            🧠 UJI PEMAHAMAN: PERUBAHAN ZAT
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Asah pemahamanmu melalui bank soal interaktif (Pilihan Ganda, Benar/Salah, Isian Singkat, Menjodohkan, dan Klasifikasi Cepat).
          </p>
        </div>

        {/* Stats HUD */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-center min-w-[90px]">
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {totalCorrect}/{totalAnswered}
            </div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Skor Tepat</div>
          </div>
          <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-center min-w-[90px]">
            <div className="text-2xl font-black text-cyan-400 font-mono">
              {filteredQuestions.length}
            </div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Total Soal</div>
          </div>
        </div>
      </div>

      {/* Filter and Mode Control */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
        {/* Question Type Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {(['all', 'pilihan_ganda', 'benar_salah', 'isian', 'menjodohkan'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                labAudio.playClick();
                setFilterType(t);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap ${
                filterType === t
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {t === 'all' ? 'Semua Tipe' : t.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Exam Mode Toggle & Timer */}
        <div className="flex items-center gap-2">
          {isExamMode ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-300 font-mono font-bold text-xs">
              <Clock className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
              <span>Sisa Waktu: {formatTime(examTimeLeft)}</span>
            </div>
          ) : (
            <button
              onClick={() => {
                labAudio.playClick();
                setIsExamMode(true);
                setExamTimeLeft(900);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-xs hover:bg-amber-500/30 transition-all flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Mode Ujian 15 Menit</span>
            </button>
          )}

          <button
            onClick={handleRestartQuiz}
            className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 transition-colors"
            title="Reset Kuis"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      {activeQuestion ? (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
          {/* Question Metadata */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-black">
                SOAL #{currentIndex + 1} / {filteredQuestions.length}
              </span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                activeQuestion.difficulty === 'mudah'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : activeQuestion.difficulty === 'sedang'
                  ? 'bg-amber-950 text-amber-300 border border-amber-800'
                  : 'bg-rose-950 text-rose-300 border border-rose-800'
              }`}>
                {activeQuestion.difficulty}
              </span>
            </div>

            <span className="text-xs text-slate-400 font-medium capitalize">
              Tipe: {activeQuestion.type.replace('_', ' ')}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
            {activeQuestion.question}
          </h2>

          {/* QUESTION TYPE SPECIFIC INTERFACE */}

          {/* 1. Multiple Choice / True-False */}
          {activeQuestion.options && activeQuestion.options.length > 0 && (
            <div className="space-y-2.5">
              {activeQuestion.options.map((opt, idx) => {
                const optString = typeof opt === 'string' ? opt : (opt as any).text;
                const isSelected = userAnswers[activeQuestion.id] === optString;
                const isChecked = checkedQuestions[activeQuestion.id];
                const isCorrect = String(optString).trim() === String(activeQuestion.correctAnswer).trim();

                let btnStyle = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-slate-700';

                if (isChecked) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-950 border-rose-500 text-rose-200 font-bold';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-cyan-950 border-cyan-400 text-cyan-200 font-bold ring-1 ring-cyan-400';
                }

                return (
                  <div
                    key={idx}
                    onClick={() => handleSelectOption(optString)}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${btnStyle}`}
                  >
                    <span className="w-7 h-7 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-black shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-xs sm:text-sm">{optString}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. Isian Singkat */}
          {(activeQuestion.type === 'isian' || activeQuestion.type === 'isian_singkat') && (
            <div className="space-y-3">
              <label className="block text-xs text-slate-400">Ketik jawaban singkat kamu di bawah ini:</label>
              <input
                type="text"
                disabled={checkedQuestions[activeQuestion.id]}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Tuliskan kata kunci / jawaban..."
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          )}

          {/* 3. Menjodohkan (Matching Pairs) */}
          {activeQuestion.type === 'menjodohkan' && activeQuestion.pairs && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">Pilih pasangan yang sesuai untuk setiap pernyataan:</p>
              <div className="space-y-2.5">
                {activeQuestion.pairs.map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <span className="w-full sm:w-1/2 text-xs font-bold text-slate-200">{item.left}</span>
                    <select
                      disabled={checkedQuestions[activeQuestion.id]}
                      value={matchingPairs[item.left] || ''}
                      onChange={(e) => {
                        labAudio.playClick();
                        setMatchingPairs((prev) => ({ ...prev, [item.left]: e.target.value }));
                      }}
                      className="w-full sm:w-1/2 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    >
                      <option value="">-- Pilih Pasangan --</option>
                      {activeQuestion.pairs?.map((p, pIdx) => (
                        <option key={pIdx} value={p.right}>
                          {p.right}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Klasifikasi */}
          {activeQuestion.type === 'klasifikasi' && (
            <div className="grid grid-cols-2 gap-3">
              {(['fisika', 'kimia'] as const).map((cat) => (
                <button
                  key={cat}
                  disabled={checkedQuestions[activeQuestion.id]}
                  onClick={() => handleSelectOption(cat)}
                  className={`p-4 rounded-2xl border text-center font-bold text-sm transition-all ${
                    userAnswers[activeQuestion.id] === cat
                      ? cat === 'fisika'
                        ? 'bg-sky-950 border-sky-400 text-sky-200'
                        : 'bg-rose-950 border-rose-400 text-rose-200'
                      : 'bg-slate-950 border-slate-800 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  {cat === 'fisika' ? '🧊 Perubahan Fisika' : '🔥 Perubahan Kimia'}
                </button>
              ))}
            </div>
          )}

          {/* Explanation Banner when Checked */}
          {checkedQuestions[activeQuestion.id] && (
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 text-xs sm:text-sm text-indigo-200 leading-relaxed space-y-1 animate-in fade-in">
              <div className="flex items-center gap-1.5 font-bold text-indigo-300">
                <HelpCircle className="w-4 h-4" />
                <span>Penjelasan Ilmiah:</span>
              </div>
              <p>{activeQuestion.explanation}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-300 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {!checkedQuestions[activeQuestion.id] ? (
              <button
                onClick={handleCheckAnswer}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg transition-all"
              >
                Periksa Jawaban
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={currentIndex === filteredQuestions.length - 1}
                className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400 bg-slate-900/60 rounded-3xl border border-slate-800">
          Tidak ada soal yang sesuai dengan filter.
        </div>
      )}
    </div>
  );
};
