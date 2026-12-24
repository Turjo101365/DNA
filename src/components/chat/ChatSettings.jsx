import { AlertCircle, RefreshCw } from 'lucide-react';

/** The settings for the local AI model. */
export function ChatSettings({
  checkConnection,
  endpoint,
  isLight,
  language,
  models,
  ollamaStatus,
  selectedModel,
  setEndpoint,
  setSelectedModel,
}) {
  return (
    <div
      className={`p-3 border-b text-xs font-mono space-y-2.5 transition-colors ${
        isLight ? 'border-slate-200 bg-slate-50 text-slate-800' : 'border-cyan-500/20 bg-slate-900/90 text-slate-200'
      }`}
    >
      <div className="flex items-center justify-between font-bold">
        <span className={isLight ? 'text-cyan-800' : 'text-cyan-300'}>
          ⚙️ {language === 'bn' ? 'ওলামা কনফিগারেশন' : 'OLLAMA CONFIGURATION'}
        </span>
        <button
          onClick={() => checkConnection(endpoint)}
          className={`flex items-center gap-1 text-[11px] cursor-pointer ${
            isLight ? 'text-slate-600 hover:text-cyan-700' : 'text-slate-400 hover:text-cyan-300'
          }`}
        >
          <RefreshCw className="w-3 h-3" /> {language === 'bn' ? 'সংযোগ পরীক্ষা' : 'Test Connection'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div>
          <label className={`block text-[10px] mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            API Endpoint
          </label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="/api/ollama"
            className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${
              isLight
                ? 'bg-white border-slate-300 text-slate-800 focus:border-cyan-500'
                : 'bg-slate-950 border-slate-800 text-slate-200 focus:border-cyan-500'
            }`}
          />
        </div>

        <div>
          <label className={`block text-[10px] mb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Model Name
          </label>
          {models.length > 0 ? (
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${
                isLight
                  ? 'bg-white border-slate-300 text-slate-800 focus:border-cyan-500'
                  : 'bg-slate-950 border-slate-800 text-slate-200 focus:border-cyan-500'
              }`}
            >
              {models.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              placeholder="llama3"
              className={`w-full px-2.5 py-1.5 rounded-lg border text-xs outline-none ${
                isLight
                  ? 'bg-white border-slate-300 text-slate-800 focus:border-cyan-500'
                  : 'bg-slate-950 border-slate-800 text-slate-200 focus:border-cyan-500'
              }`}
            />
          )}
        </div>
      </div>

      {ollamaStatus === 'offline' && (
        <div
          className={`p-2 rounded-lg border text-[11px] flex items-start gap-2 ${
            isLight
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-amber-950/40 border-amber-500/30 text-amber-200/90'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span>
              {language === 'bn'
                ? 'ওলামা লোকাল সার্ভার অফলাইনে আছে। লোকাল এলএলএম চালাতে কমান্ড দিন:'
                : 'Ollama server is offline. To chat with local models, run:'}
            </span>
            <code className={`block mt-1 px-1.5 py-0.5 rounded font-mono text-[10px] ${
              isLight ? 'bg-amber-100 text-amber-900' : 'bg-black/40 text-amber-300'
            }`}>
              ollama run llama3
            </code>
          </div>
        </div>
      )}
    </div>
  );
}
