import React from 'react';
import { ExperimentCondition } from '../types';
import { labAudio } from '../utils/audio';
import { 
  Sliders, 
  Thermometer, 
  Clock, 
  Flame, 
  Snowflake, 
  RotateCw, 
  Wind, 
  Droplet, 
  Play, 
  Pause, 
  RotateCcw,
  Sparkles,
  TrendingUp
} from 'lucide-react';

interface ConditionsPanelProps {
  condition: ExperimentCondition;
  setCondition: React.Dispatch<React.SetStateAction<ExperimentCondition>>;
  isRunning: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPauseToggle: () => void;
  onReset: () => void;
  currentSimTemp: number;
  tempHistory: { time: number; temp: number }[];
  maxDuration: number;
}

export const ConditionsPanel: React.FC<ConditionsPanelProps> = ({
  condition,
  setCondition,
  isRunning,
  isPaused,
  onStart,
  onPauseToggle,
  onReset,
  currentSimTemp,
  tempHistory,
  maxDuration,
}) => {
  const handleTempChange = (temp: number) => {
    if (isRunning) return;
    setCondition((prev) => ({
      ...prev,
      temperature: temp,
      isHeating: temp > 35,
      isCooling: temp < 15,
    }));
  };

  return (
    <div className="bg-[#0A0F1D]/75 backdrop-blur-md border border-slate-800 rounded-3xl p-4 flex flex-col h-full shadow-2xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_6px_#34d399]" />
              <h3 className="font-bold text-xs sm:text-sm text-slate-100 uppercase tracking-widest font-mono">Kondisi Eksperimen</h3>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">ATUR SUHU & PERLAKUAN ZAT</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-[#151921] px-2.5 py-1 rounded-full border border-slate-800">
          <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-cyan-400 animate-ping' : 'bg-slate-500'}`} />
          <span className="text-[10px] font-bold text-cyan-300 font-mono">
            {isRunning ? 'AKTIF' : 'STANDBY'}
          </span>
        </div>
      </div>

      {/* Control Sliders & Toggles */}
      <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-thin text-xs">
        {/* 1. Suhu (Temperature) */}
        <div className="bg-[#151921] border border-slate-800 p-3 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-slate-300 font-bold flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
              <Thermometer className="w-3.5 h-3.5 text-rose-400" />
              Suhu Termal
            </label>
            <span className={`font-mono font-bold text-xs px-2.5 py-0.5 rounded-lg border ${
              (isRunning ? currentSimTemp : condition.temperature) > 60
                ? 'bg-rose-950/80 text-rose-300 border-rose-600/60 shadow-[0_0_8px_rgba(244,63,94,0.25)]'
                : (isRunning ? currentSimTemp : condition.temperature) < 10
                ? 'bg-sky-950/80 text-sky-300 border-sky-600/60 shadow-[0_0_8px_rgba(56,189,248,0.25)]'
                : 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60'
            }`}>
              {Math.round(isRunning ? currentSimTemp : condition.temperature)} °C
            </span>
          </div>

          <input
            type="range"
            min="-20"
            max="500"
            disabled={isRunning}
            value={condition.temperature}
            onChange={(e) => handleTempChange(Number(e.target.value))}
            className="w-full h-1.5 bg-[#05070A] rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-50"
          />

          {/* Quick Presets */}
          <div className="flex gap-1 pt-1 justify-between">
            {[
              { label: '-10°C (Beku)', val: -10 },
              { label: '25°C (Ruang)', val: 25 },
              { label: '65°C (Hangat)', val: 65 },
              { label: '100°C (Didih)', val: 100 },
              { label: '450°C (Api)', val: 450 },
            ].map((p) => (
              <button
                key={p.val}
                disabled={isRunning}
                onClick={() => {
                  labAudio.playClick();
                  handleTempChange(p.val);
                }}
                className={`text-[9px] px-1.5 py-0.5 rounded-lg border transition-all font-mono ${
                  condition.temperature === p.val
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                    : 'bg-[#05070A] border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Waktu Durasi */}
        <div className="bg-[#151921] border border-slate-800 p-3 rounded-2xl space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-slate-300 font-bold flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Durasi Simulasi
            </label>
            <span className="font-mono font-bold text-xs text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded-lg border border-amber-600/50">
              {condition.duration}s
            </span>
          </div>
          <input
            type="range"
            min="5"
            max="30"
            disabled={isRunning}
            value={condition.duration}
            onChange={(e) => setCondition((p) => ({ ...p, duration: Number(e.target.value) }))}
            className="w-full h-1.5 bg-[#05070A] rounded-lg appearance-none cursor-pointer accent-amber-400 disabled:opacity-50"
          />
        </div>

        {/* 3. Toggles Grid: Pemanasan, Pendinginan, Air, Udara */}
        <div className="grid grid-cols-2 gap-2">
          {/* Pemanasan */}
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              labAudio.playClick();
              setCondition((p) => ({
                ...p,
                isHeating: !p.isHeating,
                isCooling: p.isHeating ? p.isCooling : false,
                temperature: !p.isHeating ? Math.max(p.temperature, 75) : 25,
              }));
            }}
            className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
              condition.isHeating
                ? 'bg-rose-950/70 border-rose-500 text-rose-200 font-bold shadow-[0_0_12px_rgba(244,63,94,0.3)]'
                : 'bg-[#151921] border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Flame className={`w-4 h-4 ${condition.isHeating ? 'text-rose-400 animate-pulse' : 'text-slate-500'}`} />
            <div className="text-left">
              <div className="text-[11px] font-bold">🔥 Pemanasan</div>
              <div className="text-[9px] text-slate-500 font-mono">{condition.isHeating ? 'Bunsen ON' : 'OFF'}</div>
            </div>
          </button>

          {/* Pendinginan */}
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              labAudio.playClick();
              setCondition((p) => ({
                ...p,
                isCooling: !p.isCooling,
                isHeating: p.isCooling ? p.isHeating : false,
                temperature: !p.isCooling ? Math.min(p.temperature, -5) : 25,
              }));
            }}
            className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
              condition.isCooling
                ? 'bg-sky-950/70 border-sky-500 text-sky-200 font-bold shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                : 'bg-[#151921] border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Snowflake className={`w-4 h-4 ${condition.isCooling ? 'text-sky-400 animate-spin-slow' : 'text-slate-500'}`} />
            <div className="text-left">
              <div className="text-[11px] font-bold">❄️ Pendinginan</div>
              <div className="text-[9px] text-slate-500 font-mono">{condition.isCooling ? 'Freezer ON' : 'OFF'}</div>
            </div>
          </button>

          {/* Air Pelarut */}
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              labAudio.playClick();
              setCondition((p) => ({ ...p, hasWater: !p.hasWater }));
            }}
            className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
              condition.hasWater
                ? 'bg-cyan-950/70 border-cyan-500 text-cyan-200 font-bold shadow-[0_0_10px_rgba(34,211,238,0.25)]'
                : 'bg-[#151921] border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Droplet className={`w-4 h-4 ${condition.hasWater ? 'text-cyan-400' : 'text-slate-500'}`} />
            <div className="text-left">
              <div className="text-[11px] font-bold">💧 Pelarut Air</div>
              <div className="text-[9px] text-slate-500 font-mono">{condition.hasWater ? '+ H₂O' : 'Kering'}</div>
            </div>
          </button>

          {/* Oksigen / Udara */}
          <button
            type="button"
            disabled={isRunning}
            onClick={() => {
              labAudio.playClick();
              setCondition((p) => ({ ...p, hasOxygen: !p.hasOxygen }));
            }}
            className={`p-2.5 rounded-xl border flex items-center gap-2 transition-all ${
              condition.hasOxygen
                ? 'bg-indigo-950/70 border-indigo-500 text-indigo-200 font-bold shadow-[0_0_10px_rgba(99,102,241,0.25)]'
                : 'bg-[#151921] border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wind className={`w-4 h-4 ${condition.hasOxygen ? 'text-indigo-400' : 'text-slate-500'}`} />
            <div className="text-left">
              <div className="text-[11px] font-bold">💨 Gas O₂</div>
              <div className="text-[9px] text-slate-500 font-mono">{condition.hasOxygen ? 'Terbuka' : 'Vakum'}</div>
            </div>
          </button>
        </div>

        {/* 4. Pengadukan (Stirring) */}
        <div className="bg-[#151921] border border-slate-800 p-2.5 rounded-2xl space-y-1.5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={isRunning}
              onClick={() => {
                labAudio.playClick();
                setCondition((p) => ({ ...p, isStirring: !p.isStirring, stirringSpeed: !p.isStirring ? 60 : 0 }));
              }}
              className={`flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider ${
                condition.isStirring ? 'text-teal-300' : 'text-slate-400'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${condition.isStirring ? 'text-teal-400 animate-spin' : ''}`} />
              🌀 Pengadukan Batang
            </button>
            <span className="text-[10px] font-mono text-teal-400 font-bold">
              {condition.isStirring ? `${condition.stirringSpeed}%` : 'OFF'}
            </span>
          </div>
          {condition.isStirring && (
            <input
              type="range"
              min="10"
              max="100"
              disabled={isRunning}
              value={condition.stirringSpeed}
              onChange={(e) => setCondition((p) => ({ ...p, stirringSpeed: Number(e.target.value) }))}
              className="w-full h-1.5 bg-[#05070A] rounded-lg appearance-none cursor-pointer accent-teal-400"
            />
          )}
        </div>

        {/* 5. GRAFIK SUHU REAL-TIME */}
        <div className="bg-[#151921] border border-slate-800 rounded-2xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
            <span className="flex items-center gap-1 text-cyan-400 font-mono text-[10px] uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              Grafik Suhu Waktu-Nyata (T vs t)
            </span>
            <span className="text-[10px] text-cyan-300 font-mono font-bold">
              {tempHistory.length > 0 ? `${tempHistory[tempHistory.length - 1].temp}°C` : '0°C'}
            </span>
          </div>

          {/* SVG Real-time Temperature Chart */}
          <div className="h-24 w-full bg-[#05070A] rounded-xl relative overflow-hidden border border-slate-800 flex items-center justify-center">
            {/* Horizontal Guide Lines */}
            <div className="absolute top-3 left-0 right-0 border-b border-dashed border-rose-500/30 flex justify-between px-2 text-[8px] text-rose-400 font-mono">
              <span>100°C (Didih)</span>
            </div>
            <div className="absolute top-1/2 left-0 right-0 border-b border-dashed border-slate-700/60 flex justify-between px-2 text-[8px] text-slate-500 font-mono">
              <span>25°C (Ruang)</span>
            </div>
            <div className="absolute bottom-2 left-0 right-0 border-b border-dashed border-sky-500/30 flex justify-between px-2 text-[8px] text-sky-400 font-mono">
              <span>0°C (Titik Beku)</span>
            </div>

            {/* SVG Path */}
            <svg className="w-full h-full p-2" viewBox="0 0 200 80" preserveAspectRatio="none">
              {/* Curve line */}
              {tempHistory.length > 1 ? (
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="filter drop-shadow-[0_0_6px_#22d3ee]"
                  points={tempHistory
                    .map((pt) => {
                      const x = (pt.time / Math.max(maxDuration, 1)) * 190 + 5;
                      // map temp (-20 to 120) to SVG y (75 to 5)
                      const clampedTemp = Math.max(-20, Math.min(150, pt.temp));
                      const y = 75 - ((clampedTemp + 20) / 170) * 70;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
              ) : (
                <text x="100" y="45" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">
                  Tekan Mulai untuk rekam grafik
                </text>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Action Control Buttons */}
      <div className="pt-2 border-t border-slate-800 space-y-2">
        {!isRunning ? (
          <button
            onClick={() => {
              labAudio.playClick();
              onStart();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-[0_0_20px_rgba(8,145,178,0.4)] flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98 font-mono uppercase tracking-wider"
            id="btn-mulai-eksperimen"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>MULAI EKSPERIMEN</span>
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => {
                labAudio.playClick();
                onPauseToggle();
              }}
              className={`flex-1 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border transition-all font-mono uppercase ${
                isPaused
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 hover:bg-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                  : 'bg-[#151921] border-slate-800 text-slate-200 hover:bg-slate-800'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Lanjutkan' : 'Jeda'}</span>
            </button>

            <button
              onClick={() => {
                labAudio.playClick();
                onReset();
              }}
              className="px-4 py-3 rounded-xl bg-[#151921] hover:bg-rose-950/40 border border-slate-800 hover:border-rose-700 text-slate-300 hover:text-rose-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all font-mono uppercase"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
