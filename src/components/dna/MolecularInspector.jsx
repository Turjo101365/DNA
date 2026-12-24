import { Activity } from 'lucide-react';

/** The card with the details of a base pair. */
export function MolecularInspector({ activeBase, cardX, cardY }) {
  return (
    <div
      className="fixed pointer-events-none z-50 p-4 rounded-2xl backdrop-blur-xl bg-slate-950/92 border border-cyan-500/50 shadow-[0_0_35px_rgba(0,240,255,0.25)] text-slate-100 w-80 transition-opacity duration-150"
      style={{
        left: `${cardX}px`,
        top: `${cardY}px`
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 pb-2.5 mb-2.5">
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: activeBase.color, boxShadow: `0 0 10px ${activeBase.color}` }}
          />
          <span className="font-bold text-sm font-['Orbitron'] tracking-wide" style={{ color: activeBase.color }}>
            {activeBase.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          {activeBase.pairIndex && (
            <span className="px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
              PAIR #{activeBase.pairIndex}
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
            {activeBase.formula}
          </span>
        </div>
      </div>

      {/* Molecular Classification & Pairing Details */}
      <div className="text-xs space-y-1.5 font-['Rajdhani'] font-medium">
        <div className="flex items-center justify-between text-slate-300">
          <span className="text-slate-400">Class:</span>
          <span className="font-mono text-cyan-200">{activeBase.type}</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span className="text-slate-400">Complementary Base:</span>
          <span className="font-mono text-emerald-300">{activeBase.complement}</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span className="text-slate-400">Bond Strength:</span>
          <span className="font-mono text-amber-300">{activeBase.bonds}</span>
        </div>
        <p className="text-[11px] text-slate-300 leading-tight pt-1.5 border-t border-slate-800/60 font-sans">
          {activeBase.desc}
        </p>
      </div>

      {/* Live Gesture Tracking Telemetry Status Badge */}
      {activeBase.isHandSimulation && (
        <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-cyan-400">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>CAMERA SENSOR ACTIVE</span>
          </div>
          <span className="text-slate-400 uppercase">
            {activeBase.detectSource === 'point' ? '👆 DIRECT POINT' : '👁️ FOCAL IN-VIEW'}
          </span>
        </div>
      )}
    </div>
  );
}
