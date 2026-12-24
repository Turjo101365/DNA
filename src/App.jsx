import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Tag } from 'lucide-react';
import AnatomyViewer from './components/AnatomyViewer';
import CameraFeed from './components/CameraFeed';
import GestureStatus from './components/GestureStatus';
import OrganTelemetryBar from './components/OrganTelemetryBar';
import OrganAIChatbot from './components/OrganAIChatbot';
import { DNAControls } from './controls/dnaControls';
import { detectMultiHandGesture, GESTURES } from './handTracking/gestureDetector';
import { TRANSLATIONS } from './i18n/translations';
import QuizPanel from './components/QuizPanel';
import { PARTS } from './anatomy/parts';
import { answer, isFinished, skip, startQuiz } from './quiz/quiz';
import { AppHeader } from './components/AppHeader.jsx';
import VoiceControl from './components/VoiceControl.jsx';
import { SystemSelector } from './components/SystemSelector.jsx';

export default function App() {
  const controlsRef = useRef(new DNAControls());

  // Language & Theme State with LocalStorage Persistence
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('bio_sim_lang') || 'en';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('bio_sim_theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('bio_sim_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('bio_sim_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.body.classList.add('theme-light');
    } else {
      document.documentElement.classList.remove('light');
      document.body.classList.remove('theme-light');
    }
  }, [theme]);

  const [showLabels, setShowLabels] = useState(() => localStorage.getItem('bio_sim_labels') === 'on');
  useEffect(() => {
    localStorage.setItem('bio_sim_labels', showLabels ? 'on' : 'off');
  }, [showLabels]);

  const isLight = theme === 'light';
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Navigation & Simulation State (Default: Beating Heart)
  const [activeOrgan, setActiveOrgan] = useState('HEART');
  const [heartBpm, setHeartBpm] = useState(72);
  const [brainWaveMode, setBrainWaveMode] = useState('Beta');
  const [lungBreathRate, setLungBreathRate] = useState(16);

  // System & Tracking State
  const [activeGesture, setActiveGesture] = useState(GESTURES.NONE);
  const [gestureConfidence, setGestureConfidence] = useState(0);
  const [handsCount, setHandsCount] = useState(0);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  const [useGlbModel] = useState(true);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [sensitivity] = useState(3.2);
  const [fps, setFps] = useState(60);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  // The quiz asks about the system on screen, so another system starts a new round
  const [quiz, setQuiz] = useState(null);
  const newQuiz = (organ) => startQuiz(organ, Object.keys(PARTS[organ]));
  if (quiz && quiz.organ !== activeOrgan) setQuiz(newQuiz(activeOrgan));
  const handleToggleQuiz = () => setQuiz((prev) => (prev ? null : newQuiz(activeOrgan)));

  // FPS Counter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId;

    const measureFps = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(measureFps);
    };

    animId = requestAnimationFrame(measureFps);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Update sensitivity in controls
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.sensitivity = sensitivity;
    }
  }, [sensitivity]);

  // Handle special action triggered by PEACE gesture
  useEffect(() => {
    if (!controlsRef.current) return;

    controlsRef.current.onSpecialAction = () => {
      if (activeOrgan === 'HEART') {
        // Tachycardia pulse burst
        setHeartBpm((prev) => (prev > 100 ? 72 : 128));
      } else if (activeOrgan === 'BRAIN') {
        // Cycle brainwave state
        setBrainWaveMode((prev) => {
          const modes = ['Theta', 'Alpha', 'Beta', 'Gamma'];
          const nextIdx = (modes.indexOf(prev) + 1) % modes.length;
          return modes[nextIdx];
        });
      } else if (activeOrgan === 'LUNGS') {
        // Deep breath cycle
        setLungBreathRate((prev) => (prev > 20 ? 16 : 26));
      } else if (activeOrgan === 'DNA') {
        controlsRef.current.toggleUnwind();
      }
    };
  }, [activeOrgan]);

  // Keyboard Shortcuts (1-5 to switch organs, Space for auto-spin, R for reset, E for special action)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === '1') setActiveOrgan('HEART');
      else if (e.key === '2') setActiveOrgan('BRAIN');
      else if (e.key === '3') setActiveOrgan('LUNGS');
      else if (e.key === '4') setActiveOrgan('VISCERAL');
      else if (e.key === '5') setActiveOrgan('DNA');
      else if (e.key === ' ') {
        e.preventDefault();
        handleToggleAutoRotate();
      } else if (e.key === 'r' || e.key === 'R') {
        handleReset();
      } else if (e.key === 'e' || e.key === 'E') {
        controlsRef.current.onSpecialAction?.();
      } else if (e.key === 'c' || e.key === 'C') {
        setIsChatbotOpen((prev) => !prev);
      } else if (e.key === 'q' || e.key === 'Q') {
        handleToggleQuiz();
      } else if (e.key === 'l' || e.key === 'L') {
        setShowLabels((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeOrgan]);

  // Handle hand tracking results
  const handleTrackingResults = useCallback((results) => {
    if (!results || !results.landmarks || results.landmarks.length === 0) {
      setHandsCount(0);
      setActiveGesture(GESTURES.NONE);
      setGestureConfidence(0);
      controlsRef.current.processGesture(null);
      return;
    }

    setHandsCount(results.landmarks.length);
    const gestureResult = detectMultiHandGesture(results.landmarks);

    setActiveGesture(gestureResult.gesture);
    setGestureConfidence(gestureResult.confidence || 0.85);

    controlsRef.current.processGesture(gestureResult);
  }, []);

  const handleReset = () => {
    controlsRef.current.reset();
  };

  const handleToggleAutoRotate = () => {
    controlsRef.current.toggleAutoRotate();
    setIsAutoRotate(controlsRef.current.autoRotate);
  };

  const setAutoRotate = (on) => {
    if (controlsRef.current.autoRotate !== on) handleToggleAutoRotate();
  };

  const handleVoiceCommand = (action) => {
    const actions = {
      ZOOM_IN: () => controlsRef.current.zoomBy(0.35),
      ZOOM_OUT: () => controlsRef.current.zoomBy(-0.35),
      SPIN_ON: () => setAutoRotate(true),
      SPIN_OFF: () => setAutoRotate(false),
      RESET: handleReset,
      LABELS_ON: () => setShowLabels(true),
      LABELS_OFF: () => setShowLabels(false),
      QUIZ: handleToggleQuiz
    };
    if (actions[action]) actions[action]();
    else handleOrganChange(action);
  };

  const handleOrganChange = (id) => {
    setActiveOrgan(id);
    controlsRef.current.reset();
  };

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden select-none transition-colors duration-300 ${
        isLight ? 'bg-[#f1f5f9] text-slate-800' : 'bg-[#070b14] text-slate-100'
      } ${language === 'bn' ? 'font-bangla' : 'font-sans'}`}
    >
      {/* 3D WebGL Multi-Organ Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <AnatomyViewer
          controls={controlsRef.current}
          activeOrgan={activeOrgan}
          heartBpm={heartBpm}
          brainWaveMode={brainWaveMode}
          lungBreathRate={lungBreathRate}
          useGlbModel={useGlbModel}
          theme={theme}
          language={language}
          onPick={quiz && !isFinished(quiz) ? (key) => setQuiz((prev) => prev && answer(prev, key)) : null}
          showCard={!quiz || isFinished(quiz)}
          showLabels={showLabels && (!quiz || isFinished(quiz))}
        />
      </div>

      {/* Top Header HUD Bar */}
      <AppHeader
        fps={fps}
        handleReset={handleReset}
        handleToggleAutoRotate={handleToggleAutoRotate}
        handleToggleQuiz={handleToggleQuiz}
        isAutoRotate={isAutoRotate}
        isChatbotOpen={isChatbotOpen}
        isLight={isLight}
        isQuizOpen={Boolean(quiz)}
        language={language}
        setIsChatbotOpen={setIsChatbotOpen}
        setLanguage={setLanguage}
        setTheme={setTheme}
        t={t}
        theme={theme}
      />

      {/* Primary Anatomical System Selector Bar */}
      <SystemSelector
        activeOrgan={activeOrgan}
        handleOrganChange={handleOrganChange}
        isLight={isLight}
        language={language}
        t={t}
      />

      {/* Voice and label switches. The labels would give the answers of the quiz away, so their switch is hidden then */}
      <div className="absolute top-34 right-4 sm:right-6 z-30 flex flex-col-reverse sm:flex-row items-end sm:items-start gap-2">
        <VoiceControl onCommand={handleVoiceCommand} isLight={isLight} language={language} />
        {!quiz && (
          <button
            onClick={() => setShowLabels((prev) => !prev)}
            aria-pressed={showLabels}
            title={t.labels.toggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs backdrop-blur-md cursor-pointer transition-colors ${
              showLabels
                ? isLight
                  ? 'bg-cyan-50 border-cyan-500 text-cyan-800'
                  : 'bg-cyan-950/80 border-cyan-400 text-cyan-200'
                : isLight
                  ? 'bg-white/90 border-slate-200 text-slate-700 hover:border-cyan-500'
                  : 'bg-slate-950/80 border-slate-700 text-slate-300 hover:border-cyan-500'
            }`}
          >
            <Tag className="w-3.5 h-3.5" /> {t.labels.title}
          </button>
        )}
      </div>

      {quiz && (
        <div className="absolute top-46 right-4 sm:right-6 z-20">
          <QuizPanel
            quiz={quiz}
            onSkip={() => setQuiz(skip)}
            onRestart={() => setQuiz(newQuiz(activeOrgan))}
            onClose={() => setQuiz(null)}
            theme={theme}
            language={language}
          />
        </div>
      )}

      {/* Floating Left UI HUD: Gesture Status */}
      <div className={`absolute top-34 left-6 z-20 max-w-sm ${quiz || showLabels ? 'hidden lg:block' : ''}`}>
        <GestureStatus
          currentGesture={activeGesture}
          confidence={gestureConfidence}
          handsCount={handsCount}
          activeOrgan={activeOrgan}
          theme={theme}
          language={language}
        />
      </div>

      {/* Floating Bottom-Left UI: Live Organ Telemetry */}
      <div className="absolute bottom-6 left-6 z-20">
        <OrganTelemetryBar
          organType={activeOrgan}
          heartBpm={heartBpm}
          onHeartBpmChange={setHeartBpm}
          brainWaveMode={brainWaveMode}
          onBrainWaveModeChange={setBrainWaveMode}
          lungBreathRate={lungBreathRate}
          onLungBreathRateChange={setLungBreathRate}
          onDnaUnwindToggle={() => controlsRef.current.toggleUnwind()}
          theme={theme}
          language={language}
        />
      </div>

      {/* Floating Bottom-Right UI: Picture-in-Picture Camera Feed */}
      <div className="absolute bottom-6 right-6 z-30">
        <CameraFeed
          isEnabled={isCameraEnabled}
          activeGesture={activeGesture}
          onResults={handleTrackingResults}
          onToggle={() => setIsCameraEnabled(!isCameraEnabled)}
          theme={theme}
          language={language}
        />
      </div>

      {/* Bottom Center Hint Bar */}
      <div
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none hidden lg:flex items-center gap-4 px-4 py-1.5 rounded-full backdrop-blur-md border text-[11px] font-mono transition-colors duration-300 ${
          isLight
            ? 'bg-white/90 border-slate-200 text-slate-600 shadow-md'
            : 'bg-slate-950/70 border-slate-800 text-slate-400'
        } ${language === 'bn' ? 'font-bangla' : ''}`}
      >
        <span>{t.hints.drag}</span>
        <span>•</span>
        <span>{t.hints.zoom}</span>
        <span>•</span>
        <span>{t.hints.gestures}</span>
        <span>•</span>
        <span>{t.hints.keys}</span>
        <span>•</span>
        <span>{t.hints.peace}</span>
        <span>•</span>
        <span>{t.hints.aiChat}</span>
      </div>

      {/* Floating Bio-AI Organ Chatbot Drawer */}
      <OrganAIChatbot
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        activeOrgan={activeOrgan}
        telemetry={{
          heartBpm,
          brainWaveMode,
          lungBreathRate
        }}
        theme={theme}
        language={language}
      />
    </div>
  );
}
