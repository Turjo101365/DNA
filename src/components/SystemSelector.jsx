import { ORGAN_SYSTEMS } from '../data/organSystems.js';

/** The bar that selects an anatomical system. */
export function SystemSelector({ activeOrgan, handleOrganChange, isLight, language, t }) {
  return (
    <div className="absolute top-18 inset-x-0 z-30 flex justify-center px-4 pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center gap-1 sm:gap-2 p-1.5 rounded-2xl backdrop-blur-xl border shadow-2xl overflow-x-auto max-w-full transition-colors duration-300 ${
          isLight
            ? 'bg-white/90 border-slate-200 shadow-slate-300/40'
            : 'bg-slate-950/85 border-slate-800/80'
        }`}
      >
        {ORGAN_SYSTEMS.map((org, index) => {
          const Icon = org.icon;
          const isActive = activeOrgan === org.id;
          const organInfo = t.organs[org.id] || { label: org.defaultLabel, sub: org.defaultSub };

          return (
            <button
              key={org.id}
              onClick={() => handleOrganChange(org.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 whitespace-nowrap cursor-pointer border ${
                isActive
                  ? isLight
                    ? `${org.activeBgLight} shadow-[0_2px_12px_rgba(0,0,0,0.08)] font-bold`
                    : `${org.activeBg} shadow-[0_0_20px_rgba(0,240,255,0.25)] font-bold`
                  : isLight
                    ? 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive
                    ? isLight
                      ? 'text-cyan-700 animate-pulse'
                      : 'text-cyan-300 animate-pulse'
                    : org.color
                }`}
              />
              <div className="flex flex-col items-start leading-tight">
                <span
                  className={`tracking-wider text-[11px] sm:text-xs ${
                    language === 'bn' ? 'font-bangla font-bold' : "font-['Orbitron']"
                  }`}
                >
                  {organInfo.label}
                </span>
                <span
                  className={`hidden md:block text-[9px] opacity-80 ${
                    language === 'bn' ? 'font-bangla' : 'font-sans'
                  } ${isLight ? 'text-slate-600' : 'text-slate-400'}`}
                >
                  [{index + 1}] {organInfo.sub}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
