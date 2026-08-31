import React, { useState } from 'react';
import { Material, MatterState, ChangeType } from '../types';
import { LAB_MATERIALS } from '../data/materials';
import { labAudio } from '../utils/audio';
import { saveJournalEntry, addXP } from '../utils/storage';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Flame, 
  Snowflake, 
  RotateCw, 
  Scissors, 
  Wind, 
  Layers, 
  FlaskConical, 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  BookmarkCheck
} from 'lucide-react';

interface FreeLabViewProps {
  onStudentUpdated: () => void;
}

type TreatmentType = 'pemanasan' | 'pendinginan' | 'pengadukan' | 'pencampuran' | 'pemotongan' | 'kontak_udara';

interface FreeSimOutcome {
  title: string;
  category: ChangeType;
  initialState: MatterState;
  finalState: MatterState;
  isNewSubstance: boolean;
  visualEffect: string;
  explanation: string;
  reactionFormula?: string;
}

export const FreeLabView: React.FC<FreeLabViewProps> = ({ onStudentUpdated }) => {
  const [selectedMat1, setSelectedMat1] = useState<string>('es');
  const [selectedMat2, setSelectedMat2] = useState<string>('');
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentType>('pemanasan');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simProgress, setSimProgress] = useState(0);
  const [outcome, setOutcome] = useState<FreeSimOutcome | null>(null);
  const [isNotAvailable, setIsNotAvailable] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const treatments: { id: TreatmentType; name: string; icon: string; desc: string }[] = [
    { id: 'pemanasan', name: 'Pemanasan Api', icon: '🔥', desc: 'Menaikkan suhu zat hingga ratusan derajat' },
    { id: 'pendinginan', name: 'Pendinginan Ekstrem', icon: '❄️', desc: 'Menurunkan suhu zat hingga di bawah 0°C' },
    { id: 'pengadukan', name: 'Pengadukan Larutan', icon: '🌀', desc: 'Mengaduk zat dengan batang pengaduk di air' },
    { id: 'pencampuran', name: 'Pencampuran Zat', icon: '🧪', desc: 'Mencampur dua bahan secara langsung' },
    { id: 'pemotongan', name: 'Pemotongan Mekanis', icon: '✂️', desc: 'Memotong bahan menjadi potongan kecil' },
    { id: 'kontak_udara', name: 'Kontak Udara (O₂)', icon: '💨', desc: 'Membiarkan zat terpapar oksigen lembap' },
  ];

  const handleSimulate = () => {
    labAudio.playClick();
    setIsSimulating(true);
    setSimProgress(0);
    setOutcome(null);
    setIsNotAvailable(false);
    setIsSaved(false);

    const interval = setInterval(() => {
      setSimProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          finishSimulation();
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const finishSimulation = () => {
    setIsSimulating(false);

    // Combination logic dictionary
    const key = `${selectedMat1}_${selectedTreatment}_${selectedMat2 || 'none'}`;
    const simpleKey = `${selectedMat1}_${selectedTreatment}`;

    let result: FreeSimOutcome | null = null;

    if (selectedMat1 === 'es' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Peleburan Es Menjadi Air Cair',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'cair',
        isNewSubstance: false,
        visualEffect: '💧 Es batu mencair sempurna membentuk air murni.',
        explanation: 'Es menyerap energi kalor, meningkatkan getaran kisi kristal H₂O hingga terlepas menjadi fase cair. Tidak ada zat baru.',
        reactionFormula: 'H₂O(s) + Kalor → H₂O(l)',
      };
    } else if (selectedMat1 === 'air' && selectedTreatment === 'pendinginan') {
      result = {
        title: 'Pembekuan Air Menjadi Es',
        category: 'fisika',
        initialState: 'cair',
        finalState: 'padat',
        isNewSubstance: false,
        visualEffect: '🧊 Air membeku menjadi kristal padat es.',
        explanation: 'Air melepaskan kalor sehingga molekulnya merapat menjadi padatan kisi heksagonal. Perubahan fisika.',
        reactionFormula: 'H₂O(l) - Kalor → H₂O(s)',
      };
    } else if (selectedMat1 === 'air' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Penguapan & Pendidihan Air',
        category: 'fisika',
        initialState: 'cair',
        finalState: 'gas',
        isNewSubstance: false,
        visualEffect: '☁️ Gelembung uap air mendidih deras dan membubung ke udara.',
        explanation: 'Air cair menyerap panas mencapai titik didih (100°C) dan berubah menjadi uap air gas.',
        reactionFormula: 'H₂O(l) + Kalor → H₂O(g)',
      };
    } else if (selectedMat1 === 'gula' && (selectedTreatment === 'pengadukan' || selectedTreatment === 'pencampuran')) {
      result = {
        title: 'Pelarutan Gula dalam Air',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'cair',
        isNewSubstance: false,
        visualEffect: '✨ Kristal gula larut sempurna membentuk larutan bening manis.',
        explanation: 'Molekul sukrosa terdispersi dalam molekul air. Sifat rasa manis tetap ada dan dapat dikristalkan kembali.',
        reactionFormula: 'C₁₂H₂₂O₁₁(s) + H₂O(l) → C₁₂H₂₂O₁₁(aq)',
      };
    } else if (selectedMat1 === 'garam' && (selectedTreatment === 'pengadukan' || selectedTreatment === 'pencampuran')) {
      result = {
        title: 'Pelarutan Garam dalam Air',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'cair',
        isNewSubstance: false,
        visualEffect: '🧂 Kristal garam terdisosiasi menjadi ion Na⁺ dan Cl⁻.',
        explanation: 'Pelarutan garam adalah proses fisika. Garam dapat diperoleh kembali melalui penguapan air laut.',
        reactionFormula: 'NaCl(s) + H₂O(l) → Na⁺(aq) + Cl⁻(aq)',
      };
    } else if (selectedMat1 === 'kertas' && selectedTreatment === 'pemotongan') {
      result = {
        title: 'Pemotongan Kertas',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'padat',
        isNewSubstance: false,
        visualEffect: '📄 Kertas menjadi serpihan-serpihan kecil.',
        explanation: 'Hanya dimensi ukuran yang berubah. Sifat kimia selulosa tetap utuh.',
      };
    } else if (selectedMat1 === 'kertas' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Pembakaran Kertas',
        category: 'kimia',
        initialState: 'padat',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🔥 Kertas terbakar menyala menghasilkan abu hitam dan asap gas.',
        explanation: 'Oksidasi termal memutus rantai selulosa menjadi abu karbon, gas CO₂, dan air. Terbentuk zat baru permanen.',
        reactionFormula: '(C₆H₁₀O₅)ₙ + O₂ → C (Abu) + CO₂ + H₂O + Kalor',
      };
    } else if (selectedMat1 === 'kayu' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Pembakaran Kayu',
        category: 'kimia',
        initialState: 'padat',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🪵 Kayu menyala menghasilkan arang hitam pekat dan abu.',
        explanation: 'Kayu terurai melalui reaksi pirolisis dan oksidasi menghasilkan senyawa zat baru.',
      };
    } else if (selectedMat1 === 'besi' && (selectedTreatment === 'kontak_udara' || selectedTreatment === 'pencampuran')) {
      result = {
        title: 'Perkaratan Besi (Korosi)',
        category: 'kimia',
        initialState: 'padat',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🔩 Besi mengilap tertutup kerak cokelat kemerahan rapuh.',
        explanation: 'Atom Fe teroksidasi oleh oksigen dan air membentuk senyawa karat Fe₂O₃·xH₂O.',
        reactionFormula: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O',
      };
    } else if ((selectedMat1 === 'cuka' && selectedMat2 === 'soda_kue') || (selectedMat1 === 'soda_kue' && selectedMat2 === 'cuka') || (selectedMat1 === 'cuka' && selectedTreatment === 'pencampuran')) {
      result = {
        title: 'Reaksi Asam Cuka + Soda Kue',
        category: 'kimia',
        initialState: 'cair',
        finalState: 'gas',
        isNewSubstance: true,
        visualEffect: '🫧 Ledakan buih gas CO₂ membubung deras dan suhu tabung turun.',
        explanation: 'Reaksi asam-basa menghasilkan gas karbon dioksida (CO₂), air, dan natrium asetat.',
        reactionFormula: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',
      };
    } else if (selectedMat1 === 'telur' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Pemasakan Telur (Koagulasi Protein)',
        category: 'kimia',
        initialState: 'cair',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🍳 Putih telur bening mengeras menjadi padatan putih kenyal.',
        explanation: 'Panas merusak struktur tersier protein albumin (denaturasi) dan membentuk ikatan silang baru permanen.',
      };
    } else if (selectedMat1 === 'lilin' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Pelelehan Batang Lilin',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'cair',
        isNewSubstance: false,
        visualEffect: '🕯️ Lilin parafin meleleh menjadi cairan bening hangat.',
        explanation: 'Parafin mencair pada suhu 55°C dan akan memadat kembali saat dingin tanpa mengubah rumus kimianya.',
      };
    } else if (selectedMat1 === 'susu' && (selectedTreatment === 'pencampuran' || selectedMat2 === 'cuka')) {
      result = {
        title: 'Penggumpalan Susu Asam',
        category: 'kimia',
        initialState: 'cair',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🥛 Terbentuk gumpalan dadih putih dan cairan whey kuning.',
        explanation: 'Asam memicu presipitasi kasein susu membentuk endapan zat baru.',
      };
    } else if (selectedMat1 === 'kapur_barus' && selectedTreatment === 'pemanasan') {
      result = {
        title: 'Sublimasi Kapur Barus',
        category: 'fisika',
        initialState: 'padat',
        finalState: 'gas',
        isNewSubstance: false,
        visualEffect: '🌸 Kapur barus padat langsung menguap menjadi gas aromatik.',
        explanation: 'Padatan langsung beralih ke wujud gas tanpa melalui fase cair.',
      };
    } else if (selectedMat1 === 'apel' && selectedTreatment === 'kontak_udara') {
      result = {
        title: 'Pencokelatan Enzimatis Apel',
        category: 'kimia',
        initialState: 'padat',
        finalState: 'padat',
        isNewSubstance: true,
        visualEffect: '🍎 Daging apel berubah warna menjadi cokelat gelap.',
        explanation: 'Enzim polifenol oksidase bereaksi dengan O₂ membentuk pigmen melanin baru.',
      };
    }

    if (result) {
      setOutcome(result);
      labAudio.playSuccess();
      confetti({ particleCount: 50, spread: 60 });
      addXP(5, 'Eksperimen Lab Bebas');
      onStudentUpdated();
    } else {
      setIsNotAvailable(true);
      labAudio.playError();
    }
  };

  const mat1 = LAB_MATERIALS.find((m) => m.id === selectedMat1) || LAB_MATERIALS[0];
  const mat2 = LAB_MATERIALS.find((m) => m.id === selectedMat2);

  const handleSaveFreeJournal = () => {
    if (!outcome || isSaved) return;
    labAudio.playSuccess();
    saveJournalEntry({
      experimentId: `free-exp-${Date.now()}`,
      experimentTitle: outcome.title,
      materialName: `${mat1.name}${mat2 ? ' + ' + mat2.name : ''}`,
      treatment: treatments.find((t) => t.id === selectedTreatment)?.name || selectedTreatment,
      initialState: outcome.initialState,
      finalState: outcome.finalState,
      observedChanges: outcome.visualEffect,
      isNewSubstanceFormed: outcome.isNewSubstance,
      observedIndicators: outcome.isNewSubstance ? ['Reaksi Kimia Bebas'] : [],
      userConclusion: outcome.explanation,
      changeType: outcome.category,
      studentNotes: 'Eksperimen Mandiri Mode Lab Bebas (Sandbox)',
      scoreAwarded: 10,
    });
    addXP(10, 'Simpan Jurnal Lab Bebas');
    setIsSaved(true);
    onStudentUpdated();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-amber-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wide mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Mode Eksplorasi Sandbox
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            🧪 LABORATORIUM BEBAS (FREE EXPERIMENT)
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Pilih zat apa saja, campurkan dengan bahan lain, atau beri perlakuan ekstrim untuk mengamati reaksi materi secara bebas!
          </p>
        </div>

        <button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 disabled:opacity-50 text-slate-950 font-black text-base shadow-xl shadow-amber-500/20 flex items-center gap-2.5 transition-all hover:scale-105 shrink-0"
          id="btn-simulasikan-bebas"
        >
          <FlaskConical className="w-5 h-5" />
          <span>{isSimulating ? 'MENSIMULASIKAN...' : '🔬 SIMULASIKAN HASIL'}</span>
        </button>
      </div>

      {/* Grid: 1. Pilih Bahan Utama & Campuran, 2. Pilih Perlakuan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Step 1: Bahan Utama */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 font-black text-xs flex items-center justify-center">1</span>
            <h3 className="font-bold text-slate-100 text-sm">Pilih Bahan Utama</h3>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
            {LAB_MATERIALS.map((mat) => (
              <button
                key={mat.id}
                onClick={() => {
                  labAudio.playClick();
                  setSelectedMat1(mat.id);
                }}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                  selectedMat1 === mat.id
                    ? 'bg-cyan-950 border-cyan-400 text-cyan-200 font-bold shadow-md'
                    : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-xl">{mat.emoji}</span>
                <span className="text-xs truncate">{mat.name}</span>
              </button>
            ))}
          </div>

          {/* Optional Secondary Material */}
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-bold text-slate-400 mb-1.5">
              Campuran Tambahan (Opsional):
            </label>
            <select
              value={selectedMat2}
              onChange={(e) => {
                labAudio.playClick();
                setSelectedMat2(e.target.value);
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">-- Tanpa Campuran Tambahan --</option>
              {LAB_MATERIALS.filter((m) => m.id !== selectedMat1).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.emoji} {m.name} ({m.formula || m.initialState})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Step 2: Perlakuan */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 font-black text-xs flex items-center justify-center">2</span>
            <h3 className="font-bold text-slate-100 text-sm">Pilih Perlakuan Ekstrem</h3>
          </div>

          <div className="space-y-2">
            {treatments.map((tr) => (
              <div
                key={tr.id}
                onClick={() => {
                  labAudio.playClick();
                  setSelectedTreatment(tr.id);
                }}
                className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                  selectedTreatment === tr.id
                    ? 'bg-amber-950/70 border-amber-400 text-amber-200 font-bold shadow-md'
                    : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{tr.icon}</span>
                  <div>
                    <div className="text-xs font-bold">{tr.name}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{tr.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step 3: Simulation Visual & Outcome */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-black text-xs flex items-center justify-center">3</span>
            <h3 className="font-bold text-slate-100 text-sm">Ruang Reaksi Simulasi</h3>
          </div>

          {/* Workbench Center Preview */}
          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 flex-1 flex flex-col items-center justify-center text-center relative overflow-hidden">
            {isSimulating ? (
              <div className="space-y-3">
                <FlaskConical className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
                <div className="text-sm font-bold text-white">Reaksi Sedang Berlangsung...</div>
                <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden mx-auto">
                  <div 
                    className="h-full bg-gradient-to-r from-amber-400 to-rose-400 rounded-full transition-all duration-200"
                    style={{ width: `${simProgress}%` }}
                  />
                </div>
              </div>
            ) : outcome ? (
              <div className="space-y-3 text-left w-full animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${
                    outcome.category === 'fisika'
                      ? 'bg-sky-950 text-sky-300 border-sky-700'
                      : 'bg-rose-950 text-rose-300 border-rose-700'
                  }`}>
                    {outcome.category === 'fisika' ? '🧊 Perubahan Fisika' : '🔥 Perubahan Kimia'}
                  </span>
                  <span className="text-xs text-amber-300 font-mono font-bold">+5 XP</span>
                </div>

                <h4 className="font-black text-base text-white">{outcome.title}</h4>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-200 font-medium">
                  {outcome.visualEffect}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {outcome.explanation}
                </p>
                {outcome.reactionFormula && (
                  <div className="text-[11px] font-mono text-cyan-300 bg-slate-900 p-2 rounded-lg border border-slate-800">
                    {outcome.reactionFormula}
                  </div>
                )}
              </div>
            ) : isNotAvailable ? (
              <div className="space-y-2 text-center p-4">
                <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto animate-pulse" />
                <div className="text-sm font-bold text-slate-200">Eksperimen Belum Tersedia</div>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  “Eksperimen ini belum tersedia dalam laboratorium. Cobalah kombinasi bahan dan perlakuan lain seperti Es + Panas, Cuka + Soda Kue, atau Kertas + Pembakaran.”
                </p>
              </div>
            ) : (
              <div className="space-y-2 text-center p-4">
                <div className="text-4xl">{mat1.emoji}</div>
                <div className="text-xs font-bold text-slate-300">
                  {mat1.name} {mat2 && `+ ${mat2.name}`}
                </div>
                <p className="text-[11px] text-slate-500">
                  Perlakuan: <strong className="text-slate-300">{treatments.find((t) => t.id === selectedTreatment)?.name}</strong>
                </p>
                <div className="text-[11px] text-slate-400 pt-2">
                  Tekan tombol "SIMULASIKAN HASIL" di atas.
                </div>
              </div>
            )}
          </div>

          {/* Save to Journal Button if outcome is ready */}
          {outcome && (
            <button
              onClick={handleSaveFreeJournal}
              disabled={isSaved}
              className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                isSaved
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isSaved ? 'Tersimpan di Jurnal' : '💾 Simpan Hasil ke Jurnal (+10 XP)'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
