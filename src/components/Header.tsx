import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { getLevelInfo, updateActiveStudent, getAllStudents, setActiveStudentId } from '../utils/storage';
import { labAudio } from '../utils/audio';
import { 
  FlaskConical, 
  Volume2, 
  VolumeX, 
  User, 
  Trophy, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  Compass, 
  BrainCircuit, 
  Layers, 
  Scale, 
  GraduationCap, 
  School,
  X,
  Plus
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  student: StudentProfile;
  onStudentUpdated: () => void;
  openFinalReport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  student,
  onStudentUpdated,
  openFinalReport
}) => {
  const [isMuted, setIsMuted] = useState(labAudio.isMuted);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editName, setEditName] = useState(student.name);
  const [editGrade, setEditGrade] = useState(student.grade);
  const [editSchool, setEditSchool] = useState(student.school);
  const [newStudentName, setNewStudentName] = useState('');

  const levelInfo = getLevelInfo(student.xp);
  const nextLevelMinXP = levelInfo.level < 5 ? (levelInfo.level === 1 ? 50 : levelInfo.level === 2 ? 120 : levelInfo.level === 3 ? 220 : 350) : 500;
  const currentLevelBaseXP = levelInfo.minXP;
  const progressPercent = Math.min(100, Math.max(0, ((student.xp - currentLevelBaseXP) / (nextLevelMinXP - currentLevelBaseXP)) * 100));

  const toggleMute = () => {
    labAudio.isMuted = !labAudio.isMuted;
    setIsMuted(labAudio.isMuted);
    if (!labAudio.isMuted) {
      labAudio.playClick();
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateActiveStudent((prev) => ({
      ...prev,
      name: editName.trim() || prev.name,
      grade: editGrade.trim() || prev.grade,
      school: editSchool.trim() || prev.school,
    }));
    onStudentUpdated();
    setShowProfileModal(false);
    labAudio.playSuccess();
  };

  const allStudents = getAllStudents();

  const handleSwitchStudent = (id: string) => {
    setActiveStudentId(id);
    onStudentUpdated();
    setShowProfileModal(false);
    labAudio.playClick();
  };

  const handleAddNewStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const newId = 'std-' + Date.now();
    const newStd: StudentProfile = {
      id: newId,
      name: newStudentName.trim(),
      grade: 'Kelas X - IPAS',
      school: 'SMK / SMA',
      xp: 0,
      level: 1,
      completedExperimentIds: [],
      completedMissionIds: [],
      quizAnswers: {},
      journals: [],
      freeExperimentsCount: 0,
      dragDropHighScore: 0,
    };
    const currentList = getAllStudents();
    localStorage.setItem('lab_virtual_students_v1', JSON.stringify([...currentList, newStd]));
    setActiveStudentId(newId);
    setNewStudentName('');
    onStudentUpdated();
    setShowProfileModal(false);
    labAudio.playSuccess();
  };

  const navItems = [
    { id: 'home', label: 'Beranda', icon: <Compass className="w-4 h-4" /> },
    { id: 'lab', label: 'Laboratorium', icon: <FlaskConical className="w-4 h-4 text-cyan-400" /> },
    { id: 'freelab', label: 'Lab Bebas', icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
    { id: 'missions', label: 'Misi', icon: <Trophy className="w-4 h-4 text-yellow-400" />, badge: student.completedMissionIds.length > 0 ? `${student.completedMissionIds.length}/8` : '8' },
    { id: 'quiz', label: 'Uji Pemahaman', icon: <BrainCircuit className="w-4 h-4 text-emerald-400" />, badge: '30 Soal' },
    { id: 'sortgame', label: 'Klasifikasi', icon: <Layers className="w-4 h-4 text-indigo-400" /> },
    { id: 'comparison', label: 'Fisika vs Kimia', icon: <Scale className="w-4 h-4 text-rose-400" /> },
    { id: 'journal', label: 'Jurnal Lab', icon: <BookOpen className="w-4 h-4 text-sky-400" />, badge: student.journals.length > 0 ? `${student.journals.length}` : undefined },
    { id: 'teacher', label: 'Panel Guru', icon: <School className="w-4 h-4 text-purple-400" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0F1D]/80 backdrop-blur-md border-b border-cyan-500/30 text-white shadow-xl">
      {/* Top Bar: Brand + Profile & Level + Audio Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        {/* Brand */}
        <div 
          onClick={() => {
            setActiveTab('home');
            labAudio.playClick();
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
          id="brand-header"
        >
          <div className="w-10 h-10 bg-cyan-500/20 border border-cyan-400 rounded-lg flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform">
            <FlaskConical className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold tracking-widest text-cyan-400 uppercase font-sans">
                Laboratorium Virtual
              </h1>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 rounded tracking-wider">
                V2.4 • IPAS X
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider">
              SIMULATOR PERUBAHAN ZAT
            </p>
          </div>
        </div>

        {/* Right Info: Level Bar + Student + Audio + Rapor */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Level & XP HUD Badge */}
          <div 
            onClick={() => setShowProfileModal(true)}
            className="flex items-center gap-3 bg-[#0A0F1D]/60 hover:bg-slate-800/60 border border-slate-700/80 rounded-2xl px-3 py-1.5 cursor-pointer transition-all shadow-inner"
            title="Klik untuk melihat profil & progres siswa"
            id="user-level-badge"
          >
            <div className="flex flex-col items-end hidden xs:flex">
              <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">
                Level {levelInfo.level}
              </span>
              <span className="text-xs font-bold text-yellow-500 uppercase tracking-wide">
                {levelInfo.title}
              </span>
            </div>
            
            {/* Level progress bar with glow */}
            <div className="w-20 sm:w-32 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700 hidden xs:block">
              <div 
                className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* XP Badge Pill */}
            <div className="flex items-center gap-1.5 bg-slate-800/70 px-2.5 py-1 rounded-full border border-slate-700 shadow-sm">
              <span className="text-yellow-400 text-xs">⭐</span>
              <span className="text-xs font-mono font-bold text-slate-200">{student.xp} XP</span>
            </div>
          </div>

          {/* Student Profile Button */}
          <button
            onClick={() => {
              labAudio.playClick();
              setShowProfileModal(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/60 hover:bg-slate-750 border border-slate-700 rounded-xl text-xs font-medium text-slate-200 transition-colors"
            id="student-profile-btn"
          >
            <User className="w-3.5 h-3.5 text-cyan-400" />
            <span className="max-w-[90px] truncate hidden md:inline">{student.name}</span>
          </button>

          {/* Audio Mute Toggle */}
          <button
            onClick={toggleMute}
            className={`p-2 rounded-xl border transition-colors ${
              isMuted 
                ? 'bg-rose-950/40 border-rose-800/60 text-rose-400 hover:bg-rose-900/40' 
                : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-400 hover:bg-slate-700'
            }`}
            title={isMuted ? 'Aktifkan Suara Lab' : 'Matikan Suara Lab'}
            id="sound-toggle-btn"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Rapor / Hasil Belajar */}
          <button
            onClick={() => {
              labAudio.playClick();
              openFinalReport();
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all hover:scale-[1.02] active:scale-95"
            id="final-report-btn"
          >
            <GraduationCap className="w-4 h-4" />
            <span className="hidden sm:inline font-mono uppercase tracking-wider text-[11px]">Rapor Hasil</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-bar */}
      <div className="border-t border-slate-800/80 bg-[#0A0F1D]/90 backdrop-blur-md px-2 sm:px-6 overflow-x-auto scrollbar-thin">
        <div className="max-w-7xl mx-auto flex items-center gap-1 py-1 min-w-max">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  labAudio.playClick();
                  setActiveTab(item.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/60 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
                id={`nav-tab-${item.id}`}
              >
                {item.icon}
                <span className="tracking-tight">{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold font-mono ${
                    isActive ? 'bg-cyan-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile & Student Switcher Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0A0F1D] border border-cyan-500/40 rounded-3xl w-full max-w-lg overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)] animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#151921] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-sm tracking-wide uppercase">Profil & Progres Siswa</h3>
                  <p className="text-[10px] text-slate-400 font-mono">DATABASE PENELITI IPAS</p>
                </div>
              </div>
              <button
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* Level & XP Overview Card */}
              <div className="bg-[#151921] p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-950/80 border border-cyan-500/50 flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  {levelInfo.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-cyan-300">Level {levelInfo.level} — {levelInfo.title}</span>
                    <span className="text-xs font-mono font-bold text-yellow-400">{student.xp} XP Total</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full mt-2 overflow-hidden border border-slate-700">
                    <div 
                      className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4] rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
                    <span>{currentLevelBaseXP} XP</span>
                    <span>Target: {nextLevelMinXP} XP</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-[#151921] border border-slate-800 p-3 rounded-2xl">
                  <div className="text-xl font-black text-cyan-400 font-mono">{student.completedExperimentIds.length}</div>
                  <div className="text-[11px] text-slate-400 font-medium mt-0.5">Eksperimen</div>
                </div>
                <div className="bg-[#151921] border border-slate-800 p-3 rounded-2xl">
                  <div className="text-xl font-black text-yellow-400 font-mono">{student.completedMissionIds.length}/8</div>
                  <div className="text-[11px] text-slate-400 font-medium mt-0.5">Misi Selesai</div>
                </div>
                <div className="bg-[#151921] border border-slate-800 p-3 rounded-2xl">
                  <div className="text-xl font-black text-emerald-400 font-mono">{student.journals.length}</div>
                  <div className="text-[11px] text-slate-400 font-medium mt-0.5">Jurnal Disimpan</div>
                </div>
              </div>

              {/* Edit Student Information Form */}
              <form onSubmit={handleSaveProfile} className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Identitas Peneliti</h4>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Nama Lengkap Siswa</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-[#05070A] border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                    placeholder="Contoh: Budi Santoso"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Kelas</label>
                    <input
                      type="text"
                      value={editGrade}
                      onChange={(e) => setEditGrade(e.target.value)}
                      className="w-full bg-[#05070A] border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                      placeholder="Contoh: X TKR 1 / X IPA 2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Sekolah</label>
                    <input
                      type="text"
                      value={editSchool}
                      onChange={(e) => setEditSchool(e.target.value)}
                      className="w-full bg-[#05070A] border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                      placeholder="SMK / SMA Negeri"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-[0_0_15px_rgba(8,145,178,0.4)] transition-all uppercase tracking-wider font-mono"
                >
                  Simpan Perubahan Identitas
                </button>
              </form>

              {/* Multi-Student Switcher */}
              <div className="border-t border-slate-800 pt-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
                  <span>Ganti Akun Siswa</span>
                  <span className="text-[11px] text-slate-500 font-mono">{allStudents.length} Profil</span>
                </h4>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {allStudents.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => handleSwitchStudent(s.id)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs cursor-pointer border transition-all ${
                        s.id === student.id
                          ? 'bg-cyan-950/60 border-cyan-500/60 text-cyan-200 font-bold shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                          : 'bg-[#151921]/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{getLevelInfo(s.xp).icon}</span>
                        <div>
                          <div>{s.name}</div>
                          <div className="text-[10px] text-slate-400">{s.grade}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-yellow-400 font-mono font-semibold">{s.xp} XP</div>
                        {s.id === student.id && (
                          <div className="text-[10px] text-cyan-400 font-semibold flex items-center gap-0.5 justify-end">
                            <CheckCircle2 className="w-3 h-3" /> Aktif
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add new student quick input */}
                <form onSubmit={handleAddNewStudent} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="Nama siswa baru..."
                    className="flex-1 bg-[#05070A] border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs text-slate-200 font-semibold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
