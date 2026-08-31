import React, { useState } from 'react';
import { Material, MatterState } from '../types';
import { LAB_MATERIALS } from '../data/materials';
import { labAudio } from '../utils/audio';
import { Search, Filter, Sparkles, MoveRight, Layers } from 'lucide-react';

interface MaterialsPanelProps {
  selectedMaterialId: string;
  onSelectMaterial: (materialId: string) => void;
  secondaryMaterialId?: string;
  onSelectSecondaryMaterial?: (materialId: string) => void;
  isRunning: boolean;
}

export const MaterialsPanel: React.FC<MaterialsPanelProps> = ({
  selectedMaterialId,
  onSelectMaterial,
  secondaryMaterialId,
  onSelectSecondaryMaterial,
  isRunning,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState<'semua' | MatterState>('semua');

  const filteredMaterials = LAB_MATERIALS.filter((mat) => {
    const matchesSearch = mat.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          mat.formula?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterState === 'semua' || mat.initialState === filterState;
    return matchesSearch && matchesFilter;
  });

  const handleDragStart = (e: React.DragEvent, matId: string) => {
    if (isRunning) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', matId);
    labAudio.playClick();
  };

  return (
    <div className="bg-[#0A0F1D]/75 backdrop-blur-md border border-slate-800 rounded-3xl p-4 flex flex-col h-full shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_6px_#22d3ee]" />
              <h3 className="font-bold text-xs sm:text-sm text-slate-100 uppercase tracking-widest font-mono">Inventori Bahan</h3>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">SERET ATAU KLIK UNTUK MEMILIH</p>
          </div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 bg-[#151921] text-cyan-300 rounded-full border border-slate-800 font-mono">
          {filteredMaterials.length} ITEM
        </span>
      </div>

      {/* Search & Filter */}
      <div className="py-3 space-y-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari zat atau rumus kimia..."
            className="w-full bg-[#05070A] border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono transition-colors"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex gap-1">
          {(['semua', 'padat', 'cair', 'gas'] as const).map((st) => (
            <button
              key={st}
              onClick={() => {
                labAudio.playClick();
                setFilterState(st);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase font-mono tracking-wider transition-all ${
                filterState === st
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                  : 'bg-[#151921] text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Materials Cards List */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[520px] scrollbar-thin">
        {filteredMaterials.map((mat) => {
          const isSelected = selectedMaterialId === mat.id;
          const isSecondary = secondaryMaterialId === mat.id;

          return (
            <div
              key={mat.id}
              draggable={!isRunning}
              onDragStart={(e) => handleDragStart(e, mat.id)}
              onClick={() => {
                if (isRunning) return;
                labAudio.playClick();
                onSelectMaterial(mat.id);
              }}
              className={`p-3 rounded-2xl border transition-all cursor-pointer select-none relative group ${
                isSelected
                  ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/50'
                  : isSecondary
                  ? 'bg-amber-950/40 border-amber-400/80 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                  : 'bg-[#151921]/80 hover:bg-cyan-500/5 border-slate-800 hover:border-cyan-500/40'
              } ${isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-0.5'}`}
              id={`material-card-${mat.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div 
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xl shadow-inner border border-white/10"
                    style={{ backgroundColor: `${mat.color}25` }}
                  >
                    {mat.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                      {mat.name}
                      {mat.formula && (
                        <span className="text-[9px] font-mono text-cyan-300 font-semibold px-1 py-0.2 rounded bg-cyan-950 border border-cyan-800/60">
                          {mat.formula}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 capitalize font-mono">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        mat.initialState === 'padat' ? 'bg-amber-400 shadow-[0_0_4px_#f59e0b]' : mat.initialState === 'cair' ? 'bg-cyan-400 shadow-[0_0_4px_#22d3ee]' : 'bg-emerald-400 shadow-[0_0_4px_#10b981]'
                      }`} />
                      Wujud: {mat.initialState}
                    </div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end">
                  {isSelected ? (
                    <span className="text-[9px] font-mono font-bold text-cyan-300 bg-cyan-950/90 px-2 py-0.5 rounded-full border border-cyan-400/60 shadow-[0_0_6px_rgba(34,211,238,0.3)]">
                      AKTIF (UTAMA)
                    </span>
                  ) : isSecondary ? (
                    <span className="text-[9px] font-mono font-bold text-amber-300 bg-amber-950/90 px-2 py-0.5 rounded-full border border-amber-400/60">
                      CAMPURAN
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500 group-hover:text-cyan-400 flex items-center gap-0.5 font-mono">
                      PILIH <MoveRight className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>

              <p className="text-[10.5px] text-slate-400 mt-2 line-clamp-1 group-hover:line-clamp-2 transition-all">
                {mat.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
