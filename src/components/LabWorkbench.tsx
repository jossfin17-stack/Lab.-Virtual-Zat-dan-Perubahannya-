import React, { useState, useEffect } from 'react';
import { 
  Experiment, 
  Material, 
  EquipmentType, 
  ExperimentCondition 
} from '../types';
import { LAB_EQUIPMENTS } from '../data/materials';
import { labAudio } from '../utils/audio';
import { 
  Flame, 
  Snowflake, 
  RotateCw, 
  Wind, 
  Droplets, 
  Thermometer, 
  Clock, 
  Scale as ScaleIcon,
  Sparkles,
  Info,
  Layers,
  AlertCircle
} from 'lucide-react';

interface LabWorkbenchProps {
  experiment?: Experiment;
  primaryMaterial: Material;
  secondaryMaterial?: Material;
  condition: ExperimentCondition;
  isRunning: boolean;
  progressPercent: number; // 0 to 100
  elapsedSeconds: number;
  currentStepIndex: number;
  currentSimTemp: number;
  feedbackMessage: string;
  selectedEquipment: EquipmentType;
  setSelectedEquipment: (eq: EquipmentType) => void;
  onDropMaterial: (materialId: string) => void;
}

export const LabWorkbench: React.FC<LabWorkbenchProps> = ({
  experiment,
  primaryMaterial,
  secondaryMaterial,
  condition,
  isRunning,
  progressPercent,
  elapsedSeconds,
  currentStepIndex,
  currentSimTemp,
  feedbackMessage,
  selectedEquipment,
  setSelectedEquipment,
  onDropMaterial,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const currentStep = experiment?.steps[currentStepIndex] || experiment?.steps[0];
  const visual = currentStep?.visualState;

  // Sound triggers during simulation progress
  useEffect(() => {
    if (!isRunning) return;

    // Trigger audio based on visual effects
    if (condition.isHeating && progressPercent > 5 && progressPercent < 90) {
      if (Math.random() < 0.3) labAudio.playFire();
    }
    if ((visual?.bubbleCount || 0) > 0) {
      if (Math.random() < 0.4) labAudio.playBubble();
    }
    if (condition.isStirring) {
      if (Math.random() < 0.3) labAudio.playStir();
    }
    if (condition.isCooling && progressPercent > 30) {
      if (Math.random() < 0.2) labAudio.playIceCrack();
    }
  }, [isRunning, progressPercent, condition, visual]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isRunning) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (isRunning) return;
    const matId = e.dataTransfer.getData('text/plain');
    if (matId) {
      onDropMaterial(matId);
    }
  };

  // Mass simulation calculation
  const initialMass = primaryMaterial.id === 'es' ? 50 : primaryMaterial.id === 'kertas' ? 5 : primaryMaterial.id === 'besi' ? 120 : 75;
  const currentMass = isRunning && (primaryMaterial.id === 'kertas' || primaryMaterial.id === 'kayu') && condition.isHeating
    ? Number((initialMass - (progressPercent / 100) * 3.5).toFixed(1))
    : isRunning && primaryMaterial.id === 'besi' && experiment?.category === 'kimia'
    ? Number((initialMass + (progressPercent / 100) * 8.2).toFixed(1))
    : initialMass;

  return (
    <div 
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`bg-[#0A0F1D]/75 backdrop-blur-md border rounded-3xl p-5 flex flex-col h-full shadow-2xl relative overflow-hidden transition-all ${
        isDragOver 
          ? 'border-cyan-400 ring-2 ring-cyan-400/50 bg-cyan-950/30' 
          : 'border-slate-800'
      }`}
      id="meja-laboratorium-virtual"
    >
      {/* Workbench Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/60 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm sm:text-base text-slate-100 flex items-center gap-2 tracking-wide">
              {experiment?.title || `${primaryMaterial.name} di Meja Eksperimen`}
            </h2>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 font-mono">
              <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[9px] ${
                experiment?.category === 'fisika'
                  ? 'bg-sky-950/80 text-sky-300 border border-sky-600/50 shadow-[0_0_8px_rgba(56,189,248,0.2)]'
                  : 'bg-rose-950/80 text-rose-300 border border-rose-600/50 shadow-[0_0_8px_rgba(244,63,94,0.2)]'
              }`}>
                {experiment?.category === 'fisika' ? '🧊 Perubahan Fisika' : '🔥 Perubahan Kimia'}
              </span>
              <span>•</span>
              <span className="text-slate-300 font-sans text-xs">
                Bahan: <strong className="text-cyan-300 font-semibold">{primaryMaterial.name}</strong>
                {secondaryMaterial && ` + ${secondaryMaterial.name}`}
              </span>
            </div>
          </div>
        </div>

        {/* Digital Workbench Instruments HUD */}
        <div className="flex items-center gap-2">
          {/* Digital Thermometer */}
          <div className="bg-[#151921] border border-slate-800 px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-inner">
            <Thermometer className="w-3.5 h-3.5 text-rose-400" />
            <span className="text-xs font-mono font-bold text-slate-200">
              {Math.round(currentSimTemp)}°C
            </span>
          </div>

          {/* Digital Stopwatch */}
          <div className="bg-[#151921] border border-slate-800 px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-inner">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-xs font-mono font-bold text-slate-200">
              {elapsedSeconds.toFixed(1)}s
            </span>
          </div>

          {/* Digital Scale */}
          <div className="bg-[#151921] border border-slate-800 px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-inner hidden sm:flex">
            <ScaleIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-xs font-mono font-bold text-slate-200">
              {currentMass} g
            </span>
          </div>
        </div>
      </div>

      {/* Equipment Selector Ribbon */}
      <div className="py-2.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none border-b border-slate-800/60">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1 whitespace-nowrap hidden sm:inline font-mono">
          WADAH REAKSI:
        </span>
        {LAB_EQUIPMENTS.map((eq) => {
          const isSelected = selectedEquipment === eq.id;
          return (
            <button
              key={eq.id}
              onClick={() => {
                labAudio.playClick();
                setSelectedEquipment(eq.id);
              }}
              className={`px-3 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/80 shadow-[0_0_10px_rgba(34,211,238,0.3)]'
                  : 'bg-[#151921] text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-slate-800'
              }`}
            >
              <span>{eq.icon}</span>
              <span>{eq.name}</span>
            </button>
          );
        })}
      </div>

      {/* 2.5D Virtual Laboratory Stage */}
      <div className="flex-1 min-h-[300px] sm:min-h-[380px] bg-gradient-to-b from-[#05070A] via-[#0A0F1D] to-[#05070A] rounded-2xl relative overflow-hidden border border-slate-800/80 my-3 flex flex-col items-center justify-center p-4">
        {/* Laboratory Background Grid & Ambience */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#06b6d4 1px, transparent 1px), radial-gradient(#3b82f6 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
        />

        {/* Dynamic ambient glowing aura in center */}
        <div className="absolute w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        {/* 3D Lab Bench Surface Grid / Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#05070A] via-[#0A0F1D]/80 to-transparent border-t border-cyan-500/20" />
        <div className="absolute bottom-4 left-6 right-6 h-6 bg-[#151921] rounded-xl border border-slate-800 shadow-2xl transform skew-x-6" />

        {/* Dynamic Simulation Canvas / SVG Apparatus */}
        <div className="relative z-10 w-full max-w-sm flex flex-col items-center justify-center">
          {/* Main Visual Animation Stage */}
          <div className="relative w-64 h-72 flex flex-col items-center justify-end">
            {/* Heat Waves / Smoke Particle Effects */}
            {(condition.isHeating || (visual?.smokeIntensity || 0) > 0) && (
              <div className="absolute -top-6 w-32 h-24 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 bg-gradient-to-t from-slate-400/30 to-transparent rounded-full blur-md animate-bounce opacity-75" />
                {visual?.gasEmitted && (
                  <div className="absolute top-0 text-cyan-300 font-mono text-[10px] font-bold animate-pulse">
                    CO₂ / H₂O (g) ↑
                  </div>
                )}
              </div>
            )}

            {/* APPARATUS RENDERING: BEAKER / TEST TUBE / DISH */}
            {selectedEquipment === 'tabung_reaksi' ? (
              // Tabung Reaksi (Test Tube)
              <div className="relative w-20 h-56 bg-white/5 border-2 border-cyan-500/40 rounded-b-full overflow-hidden backdrop-blur-sm flex flex-col justify-end shadow-[0_0_25px_rgba(6,182,212,0.15)]">
                {/* Liquid Level inside tube */}
                <div 
                  className="w-full transition-all duration-300 rounded-b-full relative overflow-hidden"
                  style={{
                    height: `${visual?.liquidLevel || (primaryMaterial.initialState === 'cair' ? 65 : 10)}%`,
                    backgroundColor: visual?.color || primaryMaterial.color,
                    opacity: 0.85,
                  }}
                >
                  {/* Bubbles */}
                  {(visual?.bubbleCount || 0) > 0 && (
                    <div className="absolute inset-0 flex flex-wrap items-end justify-around p-1">
                      {Array.from({ length: Math.min(12, visual?.bubbleCount || 0) }).map((_, i) => (
                        <div 
                          key={i}
                          className="w-2.5 h-2.5 bg-white/80 rounded-full animate-ping"
                          style={{ animationDuration: `${0.6 + (i % 3) * 0.3}s` }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Solid Material in Tube */}
                {primaryMaterial.initialState === 'padat' && (visual?.solidScale || 1) > 0 && (
                  <div 
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 transition-all duration-300 text-3xl flex items-center justify-center filter drop-shadow-md"
                    style={{ transform: `translateX(-50%) scale(${visual?.solidScale || 1})` }}
                  >
                    {primaryMaterial.emoji}
                  </div>
                )}
              </div>
            ) : selectedEquipment === 'wadah' ? (
              // Cawan Penguap / Piring (Evaporating Dish)
              <div className="relative w-44 h-24 bg-white/10 border-2 border-cyan-500/40 rounded-b-full overflow-hidden backdrop-blur-sm flex flex-col justify-end shadow-[0_0_25px_rgba(6,182,212,0.15)]">
                <div 
                  className="w-full transition-all duration-300 rounded-b-full flex items-center justify-center relative"
                  style={{
                    height: '60%',
                    backgroundColor: `${visual?.color || primaryMaterial.color}40`,
                  }}
                >
                  {/* Solid inside dish */}
                  <div 
                    className="text-4xl filter drop-shadow-lg transition-all duration-300"
                    style={{ transform: `scale(${visual?.solidScale !== undefined ? visual.solidScale : 1})` }}
                  >
                    {primaryMaterial.id === 'kertas' && (visual?.charProgress || 0) > 0.6 ? '🖤' : primaryMaterial.emoji}
                  </div>
                </div>
              </div>
            ) : (
              // Default: Gelas Beker (Beaker)
              <div className="relative w-40 h-52 bg-white/5 border-2 border-cyan-500/50 rounded-b-3xl overflow-hidden backdrop-blur-sm flex flex-col justify-end shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                {/* Measurement Markings */}
                <div className="absolute top-4 left-2 space-y-3 pointer-events-none opacity-50">
                  <div className="w-4 h-0.5 bg-cyan-400 text-[8px] pl-5 text-cyan-300 font-mono">150ml</div>
                  <div className="w-3 h-0.5 bg-cyan-400/80" />
                  <div className="w-4 h-0.5 bg-cyan-400 text-[8px] pl-5 text-cyan-300 font-mono">100ml</div>
                  <div className="w-3 h-0.5 bg-cyan-400/80" />
                  <div className="w-4 h-0.5 bg-cyan-400 text-[8px] pl-5 text-cyan-300 font-mono">50ml</div>
                </div>

                {/* Liquid in Beaker */}
                <div 
                  className="w-full transition-all duration-300 relative overflow-hidden"
                  style={{
                    height: `${visual?.liquidLevel || (primaryMaterial.initialState === 'cair' ? 70 : 0)}%`,
                    backgroundColor: visual?.color || primaryMaterial.color,
                    opacity: 0.85,
                  }}
                >
                  {/* Fluid Surface Shimmer */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-white/50 rounded-full" />

                  {/* Bubbles in liquid */}
                  {(visual?.bubbleCount || 0) > 0 && (
                    <div className="absolute inset-0 flex flex-wrap items-end justify-around p-2">
                      {Array.from({ length: Math.min(18, visual?.bubbleCount || 0) }).map((_, i) => (
                        <div 
                          key={i}
                          className="w-2 h-2 bg-white/90 rounded-full animate-bounce"
                          style={{ animationDuration: `${0.5 + (i % 4) * 0.2}s` }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Stirring vortex if stirring active */}
                  {condition.isStirring && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div 
                        className="w-12 h-12 border-2 border-t-white border-transparent rounded-full animate-spin opacity-75"
                        style={{ animationDuration: `${100 / Math.max(condition.stirringSpeed, 10) * 0.2}s` }}
                      />
                    </div>
                  )}
                </div>

                {/* Solid Element inside Beaker */}
                {(visual?.solidScale === undefined || visual.solidScale > 0) && (
                  <div 
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 transition-all duration-300 flex items-center justify-center filter drop-shadow-xl"
                    style={{ transform: `translateX(-50%) scale(${visual?.solidScale !== undefined ? visual.solidScale : 1})` }}
                  >
                    <span className="text-4xl select-none animate-in fade-in zoom-in duration-300">
                      {primaryMaterial.id === 'kertas' && (visual?.charProgress || 0) > 0.5 
                        ? '🖤' 
                        : primaryMaterial.id === 'besi' && (visual?.rustProgress || 0) > 0.5 
                        ? '🟤' 
                        : primaryMaterial.id === 'telur' && progressPercent > 60
                        ? '🍳'
                        : primaryMaterial.emoji}
                    </span>
                  </div>
                )}

                {/* Stirring Rod in Beaker */}
                {condition.isStirring && (
                  <div className="absolute top-0 right-8 w-2 h-44 bg-gradient-to-b from-slate-200 to-slate-400 rounded-full transform -rotate-12 origin-top animate-pulse" />
                )}
              </div>
            )}

            {/* Bunsen Burner Flame below Apparatus */}
            {condition.isHeating && (
              <div className="mt-2 flex flex-col items-center">
                {/* Flame */}
                <div className="relative flex items-center justify-center">
                  <div className="w-8 h-12 bg-gradient-to-t from-blue-600 via-amber-400 to-yellow-200 rounded-full animate-pulse blur-[1px] transform -translate-y-1 shadow-[0_0_20px_rgba(245,158,11,0.7)]" />
                  <div className="absolute bottom-0 w-4 h-6 bg-cyan-400 rounded-full animate-ping opacity-75" />
                </div>
                {/* Burner Base */}
                <div className="w-14 h-4 bg-slate-700 rounded-t-md border-t border-slate-500" />
                <div className="w-20 h-2 bg-slate-800 rounded-b-md" />
              </div>
            )}
          </div>
        </div>

        {/* Drag-over Guidance overlay */}
        {isDragOver && (
          <div className="absolute inset-0 bg-[#05070A]/85 backdrop-blur-sm flex items-center justify-center z-30">
            <div className="text-center p-5 bg-[#0A0F1D] border-2 border-cyan-400 rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.4)]">
              <Sparkles className="w-8 h-8 text-cyan-400 mx-auto animate-bounce" />
              <div className="text-sm font-bold text-white mt-2">Lepaskan Bahan di Sini</div>
              <p className="text-xs text-cyan-300 font-mono">Bahan akan dimasukkan ke wadah reaksi</p>
            </div>
          </div>
        )}

        {/* Live Step Progress Bar */}
        {isRunning && (
          <div className="absolute bottom-2 left-4 right-4 z-20">
            <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700 shadow-inner">
              <div 
                className="h-full bg-cyan-500 shadow-[0_0_12px_#06b6d4] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Live Narrative Action Feedback Box */}
      <div className="bg-[#151921] border border-slate-800 rounded-2xl p-3.5 flex items-start gap-3 shadow-inner">
        <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
          <Info className="w-4 h-4" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest font-mono">
              {currentStep ? currentStep.stageTitle : 'Log Observasi Reaksi'}
            </span>
            <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
              {isRunning ? `${Math.round(progressPercent)}% Berjalan` : 'Siap Uji'}
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {feedbackMessage || (currentStep ? currentStep.stageDescription : 'Pilih bahan dan atur perlakuan suhu/waktu pada panel kanan, lalu tekan MULAI EKSPERIMEN.')}
          </p>
        </div>
      </div>
    </div>
  );
};
