import { Activity, Bot, GraduationCap, Moon, Pause, Play, RotateCcw, Sun } from 'lucide-react';

/** The header with the global controls. */
export function AppHeader({
  fps,
  handleReset,
  handleToggleAutoRotate,
  handleToggleQuiz,
  isAutoRotate,
  isChatbotOpen,
  isLight,
  isQuizOpen,
  language,
  setIsChatbotOpen,
  setLanguage,
  setTheme,
  t,
  theme,
}) {
  return (
    <header
      className={`absolute top-0 inset-x-0 h-16 z-30 px-4 sm:px-6 flex items-center justify-between pointer-events-none backdrop-blur-md border-b transition-colors duration-300 ${
        isLight
          ? 'bg-gradient-to-b from-white/95 via-white/80 to-transparent border-slate-200/80 shadow-xs'
          : 'bg-gradient-to-b from-[#070b14]/95 via-[#070b14]/60 to-transparent border-slate-800/40'
      }`}
    >
      {/* Project Branding */}
      <div className="pointer-events-auto flex items-center gap-3 min-w-0">
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-xl border transition-all ${
            isLight
              ? 'bg-cyan-500/10 border-cyan-500/30 shadow-[0_2px_10px_rgba(6,182,212,0.2)]'
              : 'bg-cyan-500/10 border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
          }`}
        >
          <Activity className="w-5 h-5 text-cyan-500 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1
              className={`hidden sm:block text-sm sm:text-base font-extrabold tracking-wider ${
                language === 'bn' ? 'font-bangla' : "font-['Orbitron']"
              } bg-gradient-to-r ${
                isLight
                  ? 'from-cyan-700 via-sky-600 to-emerald-600'
                  : 'from-cyan-400 via-sky-300 to-emerald-400'
              } bg-clip-text text-transparent`}
            >
              {t.appTitle}
            </h1>
            <span
              className={`hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded border font-mono ${
                isLight
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-700 font-semibold'
                  : 'bg-cyan-950/80 border-cyan-500/40 text-cyan-300'
              }`}
            >
              {t.versionBadge}
            </span>
          </div>
          <p
            className={`hidden sm:block text-[11px] font-medium tracking-wide ${
              language === 'bn' ? 'font-bangla' : "font-['Rajdhani']"
            } ${isLight ? 'text-slate-600' : 'text-slate-400'}`}
          >
            {t.appSubtitle}
          </p>
        </div>
      </div>

      {/* Global Toolbar Controls */}
      <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 shrink-0">
        {/* FPS Badge */}
        <div
          className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono shadow-md ${
            isLight
              ? 'bg-white/90 border-slate-200 text-slate-700'
              : 'bg-slate-900/80 border-slate-800 text-slate-300'
          }`}
        >
          <Activity className="w-3.5 h-3.5 text-emerald-500" />
          <span>{fps} {t.fps}</span>
        </div>

        {/* Auto-Rotate Toggle */}
        <button
          onClick={handleToggleAutoRotate}
          title={isAutoRotate ? 'Pause Auto-Spin' : 'Resume Auto-Spin'}
          className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border transition-all text-xs font-mono cursor-pointer shadow-md ${
            isLight
              ? 'bg-white/90 border-slate-200 text-slate-700 hover:text-cyan-700 hover:border-cyan-400'
              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/60'
          }`}
        >
          {isAutoRotate ? (
            <Pause className="w-3.5 h-3.5 text-cyan-500" />
          ) : (
            <Play className="w-3.5 h-3.5 text-amber-500" />
          )}
          <span className="hidden md:inline">{isAutoRotate ? t.spin : t.paused}</span>
        </button>

        {/* Reset Orientation */}
        <button
          onClick={handleReset}
          title="Reset 3D Orientation and Zoom"
          className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border transition-all text-xs font-mono cursor-pointer shadow-md ${
            isLight
              ? 'bg-white/90 border-slate-200 text-slate-700 hover:text-cyan-700 hover:border-cyan-400'
              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/60'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t.reset}</span>
        </button>

        {/* Quiz Toggle */}
        <button
          onClick={handleToggleQuiz}
          title={t.quiz.open}
          aria-label={t.quiz.title}
          aria-pressed={isQuizOpen}
          className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border transition-all text-xs font-mono cursor-pointer shadow-md ${
            isQuizOpen
              ? isLight
                ? 'bg-cyan-600 border-cyan-600 text-white'
                : 'bg-cyan-500/30 border-cyan-400 text-cyan-300'
              : isLight
                ? 'bg-white/90 border-slate-200 text-slate-700 hover:text-cyan-700 hover:border-cyan-400'
                : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/60'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t.quiz.title}</span>
        </button>

        {/* AI Organ Chatbot Toggle Button */}
        <button
          onClick={() => setIsChatbotOpen((prev) => !prev)}
          title={language === 'bn' ? 'অর্গান এআই চ্যাটবট খুলুন (Ollama)' : 'Open Organ AI Chatbot (Ollama)'}
          className={`relative flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl border transition-all text-xs font-mono cursor-pointer shadow-md ${
            isChatbotOpen
              ? 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
              : isLight
                ? 'bg-white/90 border-slate-200 text-slate-700 hover:text-cyan-700 hover:border-cyan-400'
                : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/60'
          }`}
        >
          <Bot className={`w-3.5 h-3.5 ${isChatbotOpen ? 'text-cyan-300 animate-pulse' : 'text-cyan-400'}`} />
          <span className="hidden sm:inline font-bold">
            {t.aiChat || 'BIO-AI'}
          </span>
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500"></span>
          </span>
        </button>

        {/* Language Selector: Pill Toggle [ EN | বাং ] */}
        <div
          className={`flex items-center p-0.5 rounded-xl border text-xs font-mono shadow-md ${
            isLight
              ? 'bg-white/90 border-slate-200 text-slate-700'
              : 'bg-slate-900/80 border-slate-700 text-slate-300'
          }`}
        >
          <button
            onClick={() => setLanguage('en')}
            title="Switch to English"
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer text-xs ${
              language === 'en'
                ? isLight
                  ? 'bg-cyan-600 text-white font-bold shadow-xs'
                  : 'bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/40 shadow-xs'
                : isLight
                  ? 'text-slate-500 hover:text-slate-900'
                  : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('bn')}
            title="বাংলা ভাষায় পরিবর্তন করুন"
            className={`px-2 py-1 rounded-lg transition-all cursor-pointer text-xs font-bangla ${
              language === 'bn'
                ? isLight
                  ? 'bg-cyan-600 text-white font-bold shadow-xs'
                  : 'bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/40 shadow-xs'
                : isLight
                  ? 'text-slate-500 hover:text-slate-900'
                  : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            বাং
          </button>
        </div>

        {/* Theme Toggle: Sun / Moon Button */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title={theme === 'dark' ? t.themeLight : t.themeDark}
          className={`flex items-center justify-center p-2 rounded-xl border transition-all cursor-pointer shadow-md ${
            isLight
              ? 'bg-white/90 border-slate-200 text-amber-600 hover:bg-amber-50 hover:border-amber-400'
              : 'bg-slate-900/80 border-slate-700 text-amber-400 hover:text-amber-300 hover:border-amber-500/60'
          }`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
