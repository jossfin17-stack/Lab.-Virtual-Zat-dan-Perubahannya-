export type MatterState = 'padat' | 'cair' | 'gas';
export type ChangeType = 'fisika' | 'kimia' | 'tidak_berubah';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';
export type Difficulty = DifficultyLevel;

export interface Material {
  id: string;
  name: string;
  emoji: string;
  initialState: MatterState;
  color: string;
  textColor?: string;
  description: string;
  formula?: string;
  meltingPoint?: number; // °C
  boilingPoint?: number; // °C
}

export type EquipmentType = 
  | 'gelas_beker'
  | 'tabung_reaksi'
  | 'termometer'
  | 'pembakar'
  | 'stopwatch'
  | 'penjepit'
  | 'timbangan'
  | 'wadah'
  | 'sendok'
  | 'alat_pengaduk';

export interface Equipment {
  id: EquipmentType;
  name: string;
  icon: string;
  description: string;
}

export interface ExperimentCondition {
  temperature: number; // in Celsius (-20 to 500)
  duration: number; // in seconds (1 to 60)
  hasWater: boolean;
  isHeating: boolean;
  isCooling: boolean;
  isStirring: boolean;
  stirringSpeed: number; // 0 to 100
  hasOxygen: boolean;
}

export interface ChemicalIndicatorCheck {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface ExperimentStep {
  timePercent: number; // 0 to 100
  stageTitle: string;
  stageDescription: string;
  temperature: number;
  visualState: {
    state: MatterState;
    color: string;
    opacity?: number;
    bubbleCount?: number;
    flameIntensity?: number;
    smokeIntensity?: number;
    solidScale?: number;
    liquidLevel?: number;
    crystallization?: number;
    rustProgress?: number;
    charProgress?: number;
    gasEmitted?: boolean;
    lightEmitted?: boolean;
    temperatureColor?: string;
  };
}

export interface DiagnosticQuestion {
  question: string;
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanationCorrect: string;
  explanationWrong: string;
}

export interface ScientificExplanation {
  whatHappened: string;
  whyHappened: string;
  evidence: string;
  classificationReason: string;
  molecularDetail: string;
}

export interface Experiment {
  id: string;
  title: string;
  category: 'fisika' | 'kimia';
  primaryMaterialId: string;
  materialId?: string;
  secondaryMaterialId?: string;
  treatment: string;
  treatmentCode: 'pemanasan' | 'pendinginan' | 'pengadukan' | 'pencampuran' | 'pemotongan' | 'oksidasi';
  recommendedEquipment?: EquipmentType[];
  defaultEquipment?: EquipmentType;
  suggestedCondition?: Partial<ExperimentCondition>;
  initialState: MatterState;
  finalState: MatterState;
  isNewSubstanceFormed: boolean;
  isReversible: boolean;
  changeType: ChangeType;
  indicators: string[]; // e.g. ['perubahan_warna', 'terbentuk_gas']
  warningNote?: string;
  steps: ExperimentStep[];
  diagnosticQuestion: DiagnosticQuestion;
  scientificExplanation: ScientificExplanation;
  summary: string;
  difficulty: DifficultyLevel;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  targetExperimentId: string;
  targetChangeType?: ChangeType;
  targetCondition?: {
    changeType?: ChangeType;
    producesGas?: boolean;
    producesNewSubstance?: boolean;
    stateChange?: { from: MatterState; to: MatterState };
    specificExperimentId?: string;
    requiredCategoryCount?: { category: 'kimia'; count: number };
  };
  rewardXP?: number;
  xpReward: number;
  hint: string;
}

export type QuestionType = 'pilihan_ganda' | 'benar_salah' | 'menjodohkan' | 'isian' | 'klasifikasi' | 'isian_singkat';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  question: string;
  options?: string[]; // for pilihan_ganda
  correctAnswer: any; // flexible answer format
  acceptableKeywords?: string[]; // for isian
  pairs?: { left: string; right: string }[]; // for menjodohkan
  matchingPairs?: { left: { id: string; text: string }[]; right: { id: string; text: string }[] };
  itemsToClassify?: { text: string; correctCategory: 'fisika' | 'kimia' }[]; // for klasifikasi
  explanation: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number | string;
  experimentId: string;
  experimentTitle: string;
  materialName: string;
  treatment: string;
  initialState: string;
  finalState: string;
  observedChanges: string;
  isNewSubstanceFormed: boolean;
  observedIndicators: string[];
  userConclusion: string;
  changeType: ChangeType;
  studentNotes?: string;
  scoreAwarded?: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  school: string;
  xp: number;
  level: number;
  completedExperimentIds: string[];
  completedMissionIds: string[];
  quizAnswers: { [questionId: string]: boolean | { isCorrect: boolean; selected: any; timestamp: number } };
  journals: JournalEntry[];
  freeExperimentsCount: number;
  dragDropHighScore: number;
}

export interface TeacherAnalytics {
  totalStudents: number;
  averageScore: number;
  averageQuizScore: number;
  averageExperimentsCompleted: number;
  completedMissionsAverage: number;
  conceptMastery: {
    fisika: number;
    kimia: number;
    perubahanFisika: number; // 0-100%
    perubahanKimia: number; // 0-100%
    identifikasiIndikator: number; // 0-100%
    analisisReversibilitas: number; // 0-100%
    reaksiGasDanEndapan: number; // 0-100%
  };
  weakestConcepts: string[];
  hardestQuestions: { topic: string; failureRate: number; recommendation: string }[];
  mostFrequentExperiments: { name: string; count: number }[];
}
