import React, { useState, useEffect, useRef } from 'react';
import { 
  Experiment, 
  Material, 
  EquipmentType, 
  ExperimentCondition, 
  StudentProfile 
} from './types';
import { LAB_MATERIALS, LAB_EQUIPMENTS } from './data/materials';
import { LAB_EXPERIMENTS } from './data/experiments';
import { getActiveStudent, markExperimentComplete, addXP } from './utils/storage';
import { labAudio } from './utils/audio';

import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MaterialsPanel } from './components/MaterialsPanel';
import { LabWorkbench } from './components/LabWorkbench';
import { ConditionsPanel } from './components/ConditionsPanel';
import { ExperimentResultModal } from './components/ExperimentResultModal';
import { FreeLabView } from './components/FreeLabView';
import { MissionLabView } from './components/MissionLabView';
import { QuizView } from './components/QuizView';
import { DragDropGameView } from './components/DragDropGameView';
import { ComparisonView } from './components/ComparisonView';
import { JournalView } from './components/JournalView';
import { TeacherDashboard } from './components/TeacherDashboard';
import { FinalReportModal } from './components/FinalReportModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [student, setStudent] = useState<StudentProfile>(getActiveStudent());
  const [showFinalReport, setShowFinalReport] = useState<boolean>(false);

  // LAB WORKBENCH STATE
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('es');
  const [secondaryMaterialId, setSecondaryMaterialId] = useState<string | undefined>(undefined);
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType>('gelas_beker');

  const [condition, setCondition] = useState<ExperimentCondition>({
    temperature: 25,
    duration: 10,
    hasWater: false,
    hasOxygen: true,
    isHeating: false,
    isCooling: false,
    isStirring: false,
    stirringSpeed: 0,
  });

  // Simulation execution state
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentSimTemp, setCurrentSimTemp] = useState(25);
  const [tempHistory, setTempHistory] = useState<{ time: number; temp: number }[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  // Active matched experiment & result modal
  const [activeExperiment, setActiveExperiment] = useState<Experiment | undefined>(LAB_EXPERIMENTS[0]);
  const [completedModalExp, setCompletedModalExp] = useState<Experiment | null>(null);

  const timerRef = useRef<any>(null);

  // Sync active student from storage
  const handleStudentUpdated = () => {
    setStudent(getActiveStudent());
  };

  // Find best matching experiment when inputs change
  useEffect(() => {
    const found = LAB_EXPERIMENTS.find((exp) => {
      const pId = exp.primaryMaterialId || exp.materialId;
      const matchPrimary = pId === selectedMaterialId;
      const matchSecondary = secondaryMaterialId 
        ? exp.secondaryMaterialId === secondaryMaterialId 
        : !exp.secondaryMaterialId;
      return matchPrimary && matchSecondary;
    }) || LAB_EXPERIMENTS.find((exp) => (exp.primaryMaterialId || exp.materialId) === selectedMaterialId) || LAB_EXPERIMENTS[0];

    setActiveExperiment(found);
    if (found?.defaultEquipment) {
      setSelectedEquipment(found.defaultEquipment);
    }
  }, [selectedMaterialId, secondaryMaterialId]);

  // Simulation timer loop
  useEffect(() => {
    if (!isRunning || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const intervalMs = 100;
    const totalDuration = Math.max(condition.duration, 5);

    timerRef.current = setInterval(() => {
      setElapsedSeconds((prevElapsed) => {
        const nextElapsed = prevElapsed + intervalMs / 1000;
        const nextPercent = Math.min(100, (nextElapsed / totalDuration) * 100);
        setProgressPercent(nextPercent);

        // Calculate step index
        if (activeExperiment && activeExperiment.steps.length > 0) {
          const stepIdx = Math.min(
            activeExperiment.steps.length - 1,
            Math.floor((nextPercent / 100) * activeExperiment.steps.length)
          );
          setCurrentStepIndex(stepIdx);
          setFeedbackMessage(activeExperiment.steps[stepIdx].stageDescription);
        }

        // Calculate simulated dynamic temperature curve
        let targetTemp = condition.temperature;
        if (condition.isHeating) {
          targetTemp = Math.min(450, 25 + (nextPercent / 100) * (condition.temperature > 50 ? condition.temperature : 150));
        } else if (condition.isCooling) {
          targetTemp = Math.max(-15, 25 - (nextPercent / 100) * 35);
        }
        setCurrentSimTemp(targetTemp);

        // Record temperature history for graph
        setTempHistory((prev) => [...prev, { time: Number(nextElapsed.toFixed(1)), temp: Math.round(targetTemp) }]);

        // Finish simulation at 100%
        if (nextPercent >= 100) {
          clearInterval(timerRef.current);
          handleSimulationComplete();
        }

        return nextElapsed;
      });
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isPaused, condition, activeExperiment]);

  const handleStartSimulation = () => {
    labAudio.playClick();
    setIsRunning(true);
    setIsPaused(false);
    setElapsedSeconds(0);
    setProgressPercent(0);
    setCurrentStepIndex(0);
    setTempHistory([{ time: 0, temp: condition.temperature }]);
    setFeedbackMessage(activeExperiment?.steps[0]?.stageDescription || 'Eksperimen dimulai...');
  };

  const handlePauseToggle = () => {
    setIsPaused(!isPaused);
  };

  const handleResetSimulation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsRunning(false);
    setIsPaused(false);
    setElapsedSeconds(0);
    setProgressPercent(0);
    setCurrentStepIndex(0);
    setCurrentSimTemp(condition.temperature);
    setTempHistory([]);
    setFeedbackMessage('');
  };

  const handleSimulationComplete = () => {
    setIsRunning(false);
    setIsPaused(false);
    labAudio.playSuccess();

    if (activeExperiment) {
      markExperimentComplete(activeExperiment.id);
      addXP(20, `Selesai Eksperimen: ${activeExperiment.title}`);
      setCompletedModalExp(activeExperiment);
      handleStudentUpdated();
    }
  };

  const handleStartLabFromHome = (categoryFilter?: 'fisika' | 'kimia') => {
    if (categoryFilter === 'fisika') {
      setSelectedMaterialId('es');
      setSecondaryMaterialId(undefined);
      setCondition((p) => ({ ...p, isHeating: true, temperature: 65 }));
    } else if (categoryFilter === 'kimia') {
      setSelectedMaterialId('kertas');
      setSecondaryMaterialId(undefined);
      setCondition((p) => ({ ...p, isHeating: true, temperature: 350 }));
    }
    setActiveTab('lab');
  };

  const handleGoToExperiment = (expId: string) => {
    const target = LAB_EXPERIMENTS.find((e) => e.id === expId);
    if (target) {
      const pId = target.primaryMaterialId || target.materialId || 'es';
      setSelectedMaterialId(pId);
      setSecondaryMaterialId(target.secondaryMaterialId);
      if (target.defaultEquipment) setSelectedEquipment(target.defaultEquipment);
      setCondition((p) => ({
        ...p,
        temperature: target.changeType === 'fisika' && target.id === 'exp-air-membeku' ? -10 : 80,
        isHeating: target.id !== 'exp-air-membeku',
        isCooling: target.id === 'exp-air-membeku',
      }));
    }
    setActiveTab('lab');
  };

  const primaryMaterial = LAB_MATERIALS.find((m) => m.id === selectedMaterialId) || LAB_MATERIALS[0];
  const secondaryMaterial = LAB_MATERIALS.find((m) => m.id === secondaryMaterialId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        student={student}
        onStudentUpdated={handleStudentUpdated}
        openFinalReport={() => setShowFinalReport(true)}
      />

      {/* Main App Content Body */}
      <main className="flex-1 pb-12">
        {/* TAB 1: HOME VIEW */}
        {activeTab === 'home' && (
          <HomeView
            onStartLab={handleStartLabFromHome}
            onOpenTab={(tab) => setActiveTab(tab)}
            completedExpCount={student.completedExperimentIds.length}
            totalExpCount={LAB_EXPERIMENTS.length}
          />
        )}

        {/* TAB 2: VIRTUAL LABORATORY WORKBENCH (3-COLUMN INTERFACE) */}
        {activeTab === 'lab' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[640px]">
              {/* Left Column: Materials Panel (3 cols) */}
              <div className="lg:col-span-3">
                <MaterialsPanel
                  selectedMaterialId={selectedMaterialId}
                  onSelectMaterial={(id) => {
                    setSelectedMaterialId(id);
                    setSecondaryMaterialId(undefined);
                    handleResetSimulation();
                  }}
                  secondaryMaterialId={secondaryMaterialId}
                  onSelectSecondaryMaterial={(id) => {
                    setSecondaryMaterialId(id);
                    handleResetSimulation();
                  }}
                  isRunning={isRunning}
                />
              </div>

              {/* Center Column: 2.5D Virtual Lab Workbench (6 cols) */}
              <div className="lg:col-span-6">
                <LabWorkbench
                  experiment={activeExperiment}
                  primaryMaterial={primaryMaterial}
                  secondaryMaterial={secondaryMaterial}
                  condition={condition}
                  isRunning={isRunning}
                  progressPercent={progressPercent}
                  elapsedSeconds={elapsedSeconds}
                  currentStepIndex={currentStepIndex}
                  currentSimTemp={currentSimTemp}
                  feedbackMessage={feedbackMessage}
                  selectedEquipment={selectedEquipment}
                  setSelectedEquipment={setSelectedEquipment}
                  onDropMaterial={(matId) => {
                    if (matId === selectedMaterialId) return;
                    setSecondaryMaterialId(matId);
                    labAudio.playSuccess();
                  }}
                />
              </div>

              {/* Right Column: Conditions & Real-time Graph (3 cols) */}
              <div className="lg:col-span-3">
                <ConditionsPanel
                  condition={condition}
                  setCondition={setCondition}
                  isRunning={isRunning}
                  isPaused={isPaused}
                  onStart={handleStartSimulation}
                  onPauseToggle={handlePauseToggle}
                  onReset={handleResetSimulation}
                  currentSimTemp={currentSimTemp}
                  tempHistory={tempHistory}
                  maxDuration={condition.duration}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FREE LAB (SANDBOX) */}
        {activeTab === 'freelab' && (
          <FreeLabView onStudentUpdated={handleStudentUpdated} />
        )}

        {/* TAB 4: MISSION LAB */}
        {activeTab === 'missions' && (
          <MissionLabView
            student={student}
            onStudentUpdated={handleStudentUpdated}
            onGoToExperiment={handleGoToExperiment}
          />
        )}

        {/* TAB 5: QUIZ (30+ QUESTIONS) */}
        {activeTab === 'quiz' && (
          <QuizView
            student={student}
            onStudentUpdated={handleStudentUpdated}
          />
        )}

        {/* TAB 6: CLASSIFICATION DRAG AND DROP GAME */}
        {activeTab === 'sortgame' && (
          <DragDropGameView onStudentUpdated={handleStudentUpdated} />
        )}

        {/* TAB 7: COMPARISON MATRIX */}
        {activeTab === 'comparison' && (
          <ComparisonView />
        )}

        {/* TAB 8: DIGITAL JOURNAL */}
        {activeTab === 'journal' && (
          <JournalView
            student={student}
            onStudentUpdated={handleStudentUpdated}
          />
        )}

        {/* TAB 9: TEACHER DASHBOARD */}
        {activeTab === 'teacher' && (
          <TeacherDashboard onStudentUpdated={handleStudentUpdated} />
        )}
      </main>

      {/* Post-Experiment Diagnostic Modal */}
      {completedModalExp && (
        <ExperimentResultModal
          experiment={completedModalExp}
          primaryMaterial={primaryMaterial}
          secondaryMaterial={secondaryMaterial}
          onClose={() => setCompletedModalExp(null)}
          onStudentUpdated={handleStudentUpdated}
        />
      )}

      {/* Student Final Grade Report Modal */}
      {showFinalReport && (
        <FinalReportModal
          student={student}
          onClose={() => setShowFinalReport(false)}
          onRetake={() => {
            setShowFinalReport(false);
            setActiveTab('lab');
          }}
        />
      )}
    </div>
  );
}
