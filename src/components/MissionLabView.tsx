import React, { useState } from 'react';
import { Mission, StudentProfile } from '../types';
import { LAB_MISSIONS } from '../data/missions';
import { markMissionComplete, addXP } from '../utils/storage';
import { labAudio } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  ArrowRight, 
  HelpCircle, 
  Target, 
  Zap,
  Award,
  FlaskConical,
  RotateCcw
} from 'lucide-react';

interface MissionLabViewProps {
  student: StudentProfile;
  onStudentUpdated: () => void;
  onGoToExperiment: (expId: string) => void;
}

export const MissionLabView: React.FC<MissionLabViewProps> = ({
  student,
  onStudentUpdated,
  onGoToExperiment,
}) => {
  const [selectedMissionId, setSelectedMissionId] = useState<string>(LAB_MISSIONS[0].id);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  const activeMission = LAB_MISSIONS.find((m) => m.id === selectedMissionId) || LAB_MISSIONS[0];

  const handleClaimMission = (mission: Mission) => {
    // Check if target experiment is completed
    const isTargetDone = student.completedExperimentIds.includes(mission.targetExperimentId);
    if (!isTargetDone) {
      labAudio.playError();
      return;
    }

    labAudio.playSuccess();
    confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    markMissionComplete(mission.id);
    const { didLevelUp } = addXP(mission.xpReward, `Selesai Misi: ${mission.title}`);
    if (didLevelUp) labAudio.playLevelUp();
    onStudentUpdated();
  };

  const toggleHint = (missionId: string) => {
    labAudio.playClick();
    setRevealedHints((prev) => ({ ...prev, [missionId]: !prev[missionId] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-amber-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wide mb-2">
            <Trophy className="w-3.5 h-3.5" />
            Mode Gamifikasi & Tantangan Peneliti
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            🏆 MISSION LAB: MISI TANTANGAN ZAT
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
            Selesaikan 8 misi eksperimen terarah untuk membuktikan perubahan fisika dan kimia. Raih XP tinggi untuk meraih gelar Peneliti Ahli IPAS!
          </p>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center gap-4 text-center shrink-0">
          <div>
            <div className="text-2xl font-black text-amber-400">
              {student.completedMissionIds.length} / 8
            </div>
            <div className="text-[11px] text-slate-400 font-medium">Misi Selesai</div>
          </div>
          <div className="w-px h-10 bg-slate-800" />
          <div>
            <div className="text-2xl font-black text-cyan-400">
              {student.completedMissionIds.length * 30} XP
            </div>
            <div className="text-[11px] text-slate-400 font-medium">XP Terkumpul</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Mission List on Left, Active Mission Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Missions List */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider px-1">
            Daftar Misi Peneliti:
          </h3>

          <div className="space-y-2">
            {LAB_MISSIONS.map((m, idx) => {
              const isSelected = selectedMissionId === m.id;
              const isDone = student.completedMissionIds.includes(m.id);
              const isTargetExpCompleted = student.completedExperimentIds.includes(m.targetExperimentId);

              return (
                <div
                  key={m.id}
                  onClick={() => {
                    labAudio.playClick();
                    setSelectedMissionId(m.id);
                  }}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-950/70 to-slate-900 border-amber-400/80 shadow-lg ring-1 ring-amber-400/30'
                      : isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-850'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : isSelected
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : `${idx + 1}`}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                          {m.title}
                        </div>
                        <div className="text-[10px] text-slate-400 capitalize">
                          {m.targetChangeType === 'fisika' ? '🧊 Misi Fisika' : '🔥 Misi Kimia'}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono font-bold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/40">
                        +{m.xpReward} XP
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Mission Focus View */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-6">
            {/* Top Status */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Detail Misi Tantangan #{activeMission.id.replace('misi-', '')}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                  {activeMission.title}
                </h2>
              </div>

              {student.completedMissionIds.includes(activeMission.id) ? (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-950 border border-emerald-500/50 text-emerald-300 rounded-xl font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Misi Selesai
                </span>
              ) : (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-950 border border-amber-500/50 text-amber-300 rounded-xl font-bold text-xs">
                  <Target className="w-4 h-4 text-amber-400" />
                  Misi Terbuka
                </span>
              )}
            </div>

            {/* Description */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <strong className="text-amber-300 block mb-1 text-xs uppercase font-extrabold">Instruksi Misi:</strong>
              {activeMission.description}
            </div>

            {/* Target Goal Checklist */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Syarat Penyelesaian:</h4>
              <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2.5">
                  <FlaskConical className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-slate-200">
                    Lakukan eksperimen: <strong className="text-white">{activeMission.targetExperimentId.replace('exp-', '').replace(/-/g, ' ').toUpperCase()}</strong>
                  </span>
                </div>

                {student.completedExperimentIds.includes(activeMission.targetExperimentId) ? (
                  <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Eksperimen Selesai
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                    Belum Dilakukan
                  </span>
                )}
              </div>
            </div>

            {/* Hint Box (Collapsible) */}
            <div className="border border-slate-800 bg-slate-950/60 rounded-2xl p-4 space-y-2">
              <button
                onClick={() => toggleHint(activeMission.id)}
                className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
              >
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>{revealedHints[activeMission.id] ? 'Sembunyikan Petunjuk' : '💡 Butuh Petunjuk Laboratorium?'}</span>
              </button>

              {revealedHints[activeMission.id] && (
                <p className="text-xs text-slate-300 bg-slate-900 p-3 rounded-xl border border-slate-800 leading-relaxed animate-in fade-in">
                  {activeMission.hint}
                </p>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                labAudio.playClick();
                onGoToExperiment(activeMission.targetExperimentId);
              }}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all hover:border-slate-600"
            >
              <FlaskConical className="w-4 h-4 text-cyan-400" />
              <span>Buka Eksperimen Ini di Meja Lab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {!student.completedMissionIds.includes(activeMission.id) ? (
              <button
                onClick={() => handleClaimMission(activeMission)}
                disabled={!student.completedExperimentIds.includes(activeMission.targetExperimentId)}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2 transition-all hover:scale-105"
              >
                <Award className="w-4 h-4" />
                <span>Klaim Misi Selesai (+{activeMission.xpReward} XP)</span>
              </button>
            ) : (
              <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                XP Sudah Diklaim
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
