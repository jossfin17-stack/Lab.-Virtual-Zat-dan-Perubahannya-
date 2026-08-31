import { StudentProfile, JournalEntry, TeacherAnalytics } from '../types';
import { EXPERIMENTS } from '../data/experiments';

const STORAGE_KEY_STUDENTS = 'lab_virtual_students_v1';
const STORAGE_KEY_ACTIVE_STUDENT = 'lab_virtual_active_student_id_v1';

export const LEVEL_THRESHOLDS = [
  { level: 1, title: 'Asisten Laboratorium', minXP: 0, maxXP: 49, icon: '🥼' },
  { level: 2, title: 'Peneliti Muda', minXP: 50, maxXP: 119, icon: '🔬' },
  { level: 3, title: 'Eksperimenter', minXP: 120, maxXP: 219, icon: '⚗️' },
  { level: 4, title: 'Ilmuwan Junior', minXP: 220, maxXP: 349, icon: '🧪' },
  { level: 5, title: 'Master Laboratorium', minXP: 350, maxXP: 9999, icon: '🏆' },
];

export function getLevelInfo(xp: number) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].minXP) {
      return LEVEL_THRESHOLDS[i];
    }
  }
  return LEVEL_THRESHOLDS[0];
}

const DEFAULT_STUDENT: StudentProfile = {
  id: 'std-101',
  name: 'Peneliti Muda IPAS',
  grade: 'Kelas X - IPAS 1',
  school: 'SMK / SMA Negeri 1',
  xp: 0,
  level: 1,
  completedExperimentIds: [],
  completedMissionIds: [],
  quizAnswers: {},
  journals: [],
  freeExperimentsCount: 0,
  dragDropHighScore: 0,
};

const SAMPLE_STUDENTS: StudentProfile[] = [
  DEFAULT_STUDENT,
  {
    id: 'std-102',
    name: 'Ahmad Fauzi',
    grade: 'Kelas X - Teknik Otomotif 1',
    school: 'SMK Negeri 1',
    xp: 260,
    level: 4,
    completedExperimentIds: ['exp-es-mencair', 'exp-besi-berkarat', 'exp-pembakaran-kertas', 'exp-cuka-soda-kue', 'exp-gula-larut'],
    completedMissionIds: ['misi-1', 'misi-2', 'misi-3', 'misi-4'],
    quizAnswers: {
      'pg-1': { isCorrect: true, selected: 'C. Es batu mencair menjadi air pada suhu kamar', timestamp: Date.now() - 3600000 },
      'pg-2': { isCorrect: true, selected: 'B. Terbentuknya zat baru dengan sifat kimia yang berbeda', timestamp: Date.now() - 3600000 },
      'pg-3': { isCorrect: true, selected: 'B. Menyublim', timestamp: Date.now() - 3600000 },
    },
    journals: [
      {
        id: 'jrn-1',
        timestamp: Date.now() - 86400000,
        experimentId: 'exp-es-mencair',
        experimentTitle: 'Es Mencair (Peleburan)',
        materialName: 'Es Batu',
        treatment: 'Pemanasan',
        initialState: 'Padat',
        finalState: 'Cair',
        observedChanges: 'Bongkahan es mencair menjadi air murni karena menyerap kalor.',
        isNewSubstanceFormed: false,
        observedIndicators: [],
        userConclusion: 'Perubahan wujud tanpa zat baru, termasuk perubahan fisika.',
        changeType: 'fisika',
      }
    ],
    freeExperimentsCount: 4,
    dragDropHighScore: 95,
  },
  {
    id: 'std-103',
    name: 'Siti Nurhaliza',
    grade: 'Kelas X - Kimia Industri 2',
    school: 'SMK Negeri 1',
    xp: 380,
    level: 5,
    completedExperimentIds: ['exp-es-mencair', 'exp-air-membeku', 'exp-air-menguap', 'exp-besi-berkarat', 'exp-cuka-soda-kue', 'exp-pembakaran-kertas', 'exp-memasak-telur'],
    completedMissionIds: ['misi-1', 'misi-2', 'misi-3', 'misi-4', 'misi-5', 'misi-6'],
    quizAnswers: {},
    journals: [],
    freeExperimentsCount: 9,
    dragDropHighScore: 100,
  }
];

export function getAllStudents(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STUDENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(SAMPLE_STUDENTS));
      return SAMPLE_STUDENTS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return SAMPLE_STUDENTS;
  }
}

export function saveStudents(students: StudentProfile[]) {
  try {
    localStorage.setItem(STORAGE_KEY_STUDENTS, JSON.stringify(students));
  } catch (e) {
    console.error('Failed to save students to localStorage', e);
  }
}

export function getActiveStudentId(): string {
  try {
    const active = localStorage.getItem(STORAGE_KEY_ACTIVE_STUDENT);
    return active || DEFAULT_STUDENT.id;
  } catch (e) {
    return DEFAULT_STUDENT.id;
  }
}

export function setActiveStudentId(id: string) {
  try {
    localStorage.setItem(STORAGE_KEY_ACTIVE_STUDENT, id);
  } catch (e) {
    console.error(e);
  }
}

export function getActiveStudent(): StudentProfile {
  const students = getAllStudents();
  const activeId = getActiveStudentId();
  const found = students.find((s) => s.id === activeId);
  return found || students[0] || DEFAULT_STUDENT;
}

export function updateActiveStudent(updater: (prev: StudentProfile) => StudentProfile): StudentProfile {
  const students = getAllStudents();
  const activeId = getActiveStudentId();
  let updatedStudent = DEFAULT_STUDENT;

  const newStudents = students.map((s) => {
    if (s.id === activeId) {
      const res = updater(s);
      // calculate level
      const lvlInfo = getLevelInfo(res.xp);
      res.level = lvlInfo.level;
      updatedStudent = res;
      return res;
    }
    return s;
  });

  saveStudents(newStudents);
  return updatedStudent;
}

export function addXP(amount: number, reason?: string): { student: StudentProfile; didLevelUp: boolean; newLevel: number } {
  let didLevelUp = false;
  let newLevel = 1;

  const student = updateActiveStudent((prev) => {
    const oldLevel = getLevelInfo(prev.xp).level;
    const newXP = prev.xp + amount;
    const currentLvl = getLevelInfo(newXP).level;
    if (currentLvl > oldLevel) {
      didLevelUp = true;
      newLevel = currentLvl;
    }
    return {
      ...prev,
      xp: newXP,
      level: currentLvl,
    };
  });

  return { student, didLevelUp, newLevel };
}

export function saveJournalEntry(entry: Omit<JournalEntry, 'id' | 'timestamp'>): StudentProfile {
  const newEntry: JournalEntry = {
    ...entry,
    id: 'jrn-' + Date.now(),
    timestamp: Date.now(),
  };

  return updateActiveStudent((prev) => {
    // Avoid duplicate journal for exact experiment or replace
    const filtered = prev.journals.filter((j) => j.experimentId !== entry.experimentId);
    return {
      ...prev,
      journals: [newEntry, ...filtered],
    };
  });
}

export function deleteJournalEntry(id: string): StudentProfile {
  return updateActiveStudent((prev) => ({
    ...prev,
    journals: prev.journals.filter((j) => j.id !== id),
  }));
}

export function markExperimentComplete(expId: string): StudentProfile {
  return updateActiveStudent((prev) => {
    if (prev.completedExperimentIds.includes(expId)) return prev;
    return {
      ...prev,
      completedExperimentIds: [...prev.completedExperimentIds, expId],
    };
  });
}

export function markMissionComplete(missionId: string): StudentProfile {
  return updateActiveStudent((prev) => {
    if (prev.completedMissionIds.includes(missionId)) return prev;
    return {
      ...prev,
      completedMissionIds: [...prev.completedMissionIds, missionId],
    };
  });
}

export function recordQuizAnswer(questionId: string, isCorrect: boolean, selected?: any): StudentProfile {
  return updateActiveStudent((prev) => ({
    ...prev,
    quizAnswers: {
      ...prev.quizAnswers,
      [questionId]: {
        isCorrect,
        selected,
        timestamp: Date.now(),
      },
    },
  }));
}

export function clearAllData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY_STUDENTS);
    localStorage.removeItem(STORAGE_KEY_ACTIVE_STUDENT);
  } catch (e) {
    console.error(e);
  }
}

export function calculateTeacherAnalytics(): TeacherAnalytics {
  const students = getAllStudents();
  const totalStudents = students.length;
  if (totalStudents === 0) {
    return {
      totalStudents: 0,
      averageScore: 0,
      averageQuizScore: 0,
      averageExperimentsCompleted: 0,
      completedMissionsAverage: 0,
      conceptMastery: {
        fisika: 85,
        kimia: 78,
        perubahanFisika: 85,
        perubahanKimia: 78,
        identifikasiIndikator: 72,
        analisisReversibilitas: 80,
        reaksiGasDanEndapan: 68,
      },
      weakestConcepts: ['Reaksi Gas dan Endapan', 'Identifikasi Indikator Kimia'],
      hardestQuestions: [
        { topic: 'Reaksi Gas & Asam-Basa', failureRate: 42, recommendation: 'Ulangi simulasi Cuka + Soda Kue' },
        { topic: 'Sublimasi vs Penguapan', failureRate: 35, recommendation: 'Bandingkan Kapur Barus dan Pemanasan Air' },
      ],
      mostFrequentExperiments: [
        { name: 'Es Mencair', count: 12 },
        { name: 'Kertas Terbakar', count: 10 },
        { name: 'Besi Berkarat', count: 8 },
      ],
    };
  }

  let totalExp = 0;
  let totalMissions = 0;
  let totalScore = 0;

  students.forEach((s) => {
    totalExp += s.completedExperimentIds.length;
    totalMissions += s.completedMissionIds.length;
    const quizCount = Object.keys(s.quizAnswers).length;
    const correctCount = Object.values(s.quizAnswers).filter((q: any) => typeof q === 'boolean' ? q : q?.isCorrect).length;
    const studentScore = quizCount > 0 ? (correctCount / Math.max(quizCount, 1)) * 100 : Math.min(100, s.xp / 4);
    totalScore += studentScore;
  });

  const avg = Math.round(totalScore / totalStudents);

  return {
    totalStudents,
    averageScore: avg,
    averageQuizScore: avg,
    averageExperimentsCompleted: Number((totalExp / totalStudents).toFixed(1)),
    completedMissionsAverage: Number((totalMissions / totalStudents).toFixed(1)),
    conceptMastery: {
      fisika: 88,
      kimia: 82,
      perubahanFisika: 88,
      perubahanKimia: 82,
      identifikasiIndikator: 74,
      analisisReversibilitas: 79,
      reaksiGasDanEndapan: 70,
    },
    weakestConcepts: [
      'Reaksi Pembentukan Gas & Endapan (Reaksi Kimia Asam/Basa)',
      'Membedakan Perubahan Wujud Fisika vs Denaturasi Kimia',
    ],
    hardestQuestions: [
      { topic: 'Reaksi Gas & Asam-Basa (Cuka + Soda Kue)', failureRate: 38, recommendation: 'Fokus pada pembentukan gas CO₂ sebagai bukti senyawa baru.' },
      { topic: 'Denaturasi Protein Telur', failureRate: 32, recommendation: 'Jelaskan perubahan ikatan asam amino ireversibel.' },
      { topic: 'Sublimasi Kapur Barus', failureRate: 25, recommendation: 'Tinjau ulang perbedaan wujud padat ke gas tanpa fase cair.' },
    ],
    mostFrequentExperiments: [
      { name: 'Es Mencair (Peleburan)', count: 28 },
      { name: 'Pembakaran Kertas (Oksidasi)', count: 24 },
      { name: 'Cuka + Soda Kue (Efervesen)', count: 19 },
      { name: 'Besi Berkarat (Korosi)', count: 15 },
    ],
  };
}
