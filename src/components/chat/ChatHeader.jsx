import { Bot, Maximize2, Minimize2, Settings, X } from 'lucide-react';

/** The header of the chat with its buttons. */
export function ChatHeader({
  isExpanded,
  isLight,
  language,
  ollamaStatus,
  onClose,
  selectedModel,
  setIsExpanded,
  setShowSettings,
  showSettings,
}) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 border-b transition-colors ${
        isLight ? 'border-slate-200 bg-slate-50/90' : 'border-slate-800 bg-slate-900/60'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <div
          className={`relative flex items-center justify-center w-8 h-8 rounded-xl border transition-all ${
            isLight
              ? 'bg-cyan-50 border-cyan-300 text-cyan-700 shadow-sm'
              : 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.3)]'
          }`}
        >
          <Bot className="w-4 h-4 animate-pulse" />
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 ${
              isLight ? 'border-white' : 'border-slate-950'
            } ${
              ollamaStatus === 'connected'
                ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                : ollamaStatus === 'checking'
                ? 'bg-amber-400 animate-ping'
                : 'bg-rose-500'
            }`}
          />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2
              className={`text-xs sm:text-sm font-extrabold tracking-wider ${
                language === 'bn' ? 'font-bangla' : "font-['Orbitron']"
              } bg-gradient-to-r ${
                isLight
                  ? 'from-cyan-700 via-sky-600 to-emerald-600'
                  : 'from-cyan-300 via-sky-200 to-emerald-300'
              } bg-clip-text text-transparent`}
            >
              {language === 'bn' ? 'বায়ো-এআই সহকারী' : 'BIO-AI ASSISTANT'}
            </h2>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                isLight
                  ? 'bg-cyan-50 border-cyan-300 text-cyan-700 font-semibold'
                  : 'bg-cyan-950/80 border-cyan-500/40 text-cyan-300'
              }`}
            >
              OLLAMA
            </span>
          </div>
          <div className={`flex items-center gap-2 text-[11px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                ollamaStatus === 'connected' ? 'bg-emerald-400' : 'bg-rose-400'
              }`}
            />
            <span>
              {ollamaStatus === 'connected'
                ? `Model: ${selectedModel}`
                : ollamaStatus === 'checking'
                ? (language === 'bn' ? 'Ollama সংযোগ পরীক্ষা হচ্ছে...' : 'Connecting to Ollama...')
                : (language === 'bn' ? 'অফলাইন এনসাইক্লোপিডিয়া মোড' : 'Ollama Offline (Bio-Data)')}
            </span>
          </div>
        </div>
      </div>

      {/* Header Action Buttons */}
      <div className="flex items-center gap-1">
        {/* Settings Toggle */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          title="Ollama Settings"
          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
            showSettings
              ? isLight
                ? 'bg-cyan-100 border-cyan-400 text-cyan-800'
                : 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
              : isLight
                ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
        </button>

        {/* Expand / Minimize Width */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? 'Standard Width' : 'Expand Width'}
          className={`hidden md:flex p-1.5 rounded-lg border transition-colors cursor-pointer ${
            isLight
              ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>

        {/* Close Panel */}
        <button
          onClick={onClose}
          title="Close Assistant"
          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
            isLight
              ? 'bg-white border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-300'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/50'
          }`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
