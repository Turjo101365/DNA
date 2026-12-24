/** The card that describes the part under the pointer. */
export function AnatomyCard({ hoveredData, isLight, tViewer }) {
  return (
    <div
      className={`fixed pointer-events-none z-50 p-4 rounded-2xl backdrop-blur-2xl border transition-opacity duration-150 max-w-sm ${
        isLight
          ? 'bg-white/95 border-cyan-500/40 shadow-[0_10px_35px_rgba(0,0,0,0.15)] text-slate-800'
          : 'bg-slate-950/90 border-cyan-500/50 shadow-[0_0_35px_rgba(0,240,255,0.3)] text-slate-100'
      }`}
      style={{
        left: `${Math.min(window.innerWidth - 380, hoveredData.clientX + 20)}px`,
        top: `${Math.min(window.innerHeight - 260, hoveredData.clientY - 40)}px`
      }}
    >
      <div className={`flex items-center justify-between gap-3 border-b pb-2 mb-2 ${isLight ? 'border-slate-200' : 'border-slate-800/80'}`}>
        <div
          className="font-bold text-sm tracking-wide font-['Orbitron'] flex items-center gap-1.5"
          style={{ color: hoveredData.color || (isLight ? '#0284c7' : '#38bdf8') }}
        >
          <span>{hoveredData.name}</span>
        </div>
        {hoveredData.system && (
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
            isLight ? 'bg-slate-100 border border-slate-200 text-cyan-700 font-semibold' : 'bg-slate-800/80 text-cyan-300'
          }`}>
            {hoveredData.system}
          </span>
        )}
      </div>

      <div className="text-xs space-y-1.5 font-['Rajdhani'] font-medium">
        {hoveredData.latin && (
          <div className={`italic text-[11px] ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
            <span className={`${isLight ? 'text-slate-500' : 'text-slate-500'} not-italic`}>{tViewer.latin}</span> {hoveredData.latin}
          </div>
        )}
        {hoveredData.pressure && (
          <div className={isLight ? 'text-slate-700' : 'text-slate-300'}>
            <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{tViewer.pressure}</span> {hoveredData.pressure}
          </div>
        )}
        {hoveredData.volume && (
          <div className={isLight ? 'text-slate-700' : 'text-slate-300'}>
            <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{tViewer.volume}</span> {hoveredData.volume}
          </div>
        )}
        {hoveredData.neurons && (
          <div className={isLight ? 'text-slate-700' : 'text-slate-300'}>
            <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{tViewer.neurons}</span> {hoveredData.neurons}
          </div>
        )}
        {hoveredData.capacity && (
          <div className={isLight ? 'text-slate-700' : 'text-slate-300'}>
            <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{tViewer.capacity}</span> {hoveredData.capacity}
          </div>
        )}
        {hoveredData.gfr && (
          <div className={isLight ? 'text-slate-700' : 'text-slate-300'}>
            <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>{tViewer.gfr}</span> {hoveredData.gfr}
          </div>
        )}

        <p className={`text-[11.5px] leading-snug pt-1 font-sans border-t ${isLight ? 'text-slate-700 border-slate-200' : 'text-slate-300 border-slate-900'}`}>
          {hoveredData.function || hoveredData.desc}
        </p>

        {hoveredData.fact && (
          <div className={`p-2 rounded-lg border text-[10.5px] font-sans leading-tight ${
            isLight ? 'bg-cyan-50/80 border-cyan-200 text-cyan-900' : 'bg-cyan-950/30 border-cyan-500/20 text-cyan-200/90'
          }`}>
            💡 <span className="font-semibold">{tViewer.clinicalFact}</span> {hoveredData.fact}
          </div>
        )}
      </div>
    </div>
  );
}
