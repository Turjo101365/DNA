import MarkdownView from '../MarkdownView';
import { Check, Copy, RefreshCw, Volume2, VolumeX } from 'lucide-react';

/** The list of chat messages. */
export function ChatMessages({
  copiedId,
  handleCopy,
  handleToggleSpeech,
  isLight,
  isLoading,
  isSpeaking,
  language,
  messages,
  messagesEndRef,
  streamingContent,
}) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((msg) => {
        const isUser = msg.role === 'user';
        return (
          <div
            key={msg.id}
            className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} group`}
          >
            <div
              className={`flex items-center gap-2 mb-1 px-1 text-[10px] font-mono ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              <span>{isUser ? (language === 'bn' ? 'আপনি' : 'USER') : (language === 'bn' ? 'বায়ো-এআই' : 'BIO-AI ASSISTANT')}</span>
              <span>•</span>
              <span>{msg.timestamp}</span>
              {msg.isOfflineFallback && (
                <span
                  className={`px-1 rounded border ${
                    isLight
                      ? 'bg-amber-100 border-amber-300 text-amber-800 font-semibold'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-400'
                  }`}
                >
                  {language === 'bn' ? 'এনসাইক্লোপিডিয়া' : 'ENCYCLOPEDIA'}
                </span>
              )}
              {msg.modelUsed && (
                <span
                  className={`px-1 rounded border ${
                    isLight
                      ? 'bg-cyan-100 border-cyan-300 text-cyan-800 font-semibold'
                      : 'bg-cyan-950/60 border-cyan-500/30 text-cyan-400'
                  }`}
                >
                  {msg.modelUsed}
                </span>
              )}
            </div>

            <div
              className={`relative max-w-[92%] rounded-2xl p-3.5 text-xs sm:text-sm shadow-md leading-relaxed ${
                isUser
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-none font-medium'
                  : isLight
                    ? 'bg-slate-100/90 border border-slate-200 text-slate-800 rounded-tl-none'
                    : 'bg-slate-900/90 border border-slate-800 text-slate-100 rounded-tl-none'
              }`}
            >
              {isUser ? (
                <p className="whitespace-pre-wrap">{msg.content}</p>
              ) : (
                <MarkdownView content={msg.content} />
              )}

              {/* Message Utility Controls */}
              {!isUser && (
                <div
                  className={`mt-2.5 pt-2 border-t flex items-center justify-between text-[11px] font-mono ${
                    isLight ? 'border-slate-200 text-slate-500' : 'border-slate-800/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className={`flex items-center gap-1 transition-colors cursor-pointer ${
                        isLight ? 'hover:text-cyan-700' : 'hover:text-cyan-300'
                      }`}
                      title="Copy text"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500 font-semibold">{language === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{language === 'bn' ? 'কপি' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleToggleSpeech(msg.content)}
                      className={`flex items-center gap-1 transition-colors cursor-pointer ${
                        isLight ? 'hover:text-cyan-700' : 'hover:text-cyan-300'
                      }`}
                      title="Read aloud"
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="w-3 h-3 text-rose-500" />
                          <span className="text-rose-500 font-semibold">{language === 'bn' ? 'অডিও থামান' : 'Stop Audio'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3" />
                          <span>{language === 'bn' ? 'শুনুন' : 'Listen'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Live Streaming Indicator & In-Progress Chunk */}
      {isLoading && streamingContent && (
        <div className="flex flex-col items-start">
          <div className={`flex items-center gap-2 mb-1 px-1 text-[10px] font-mono animate-pulse ${
            isLight ? 'text-cyan-700' : 'text-cyan-400'
          }`}>
            <span>{language === 'bn' ? 'বায়ো-এআই লিখছে...' : 'BIO-AI GENERATING...'}</span>
          </div>
          <div
            className={`max-w-[92%] rounded-2xl rounded-tl-none p-3.5 border text-xs sm:text-sm shadow-md leading-relaxed ${
              isLight
                ? 'bg-slate-100 border-cyan-400 text-slate-800'
                : 'bg-slate-900/90 border-cyan-500/40 text-slate-100'
            }`}
          >
            <MarkdownView content={streamingContent} />
            <span className={`inline-block w-2 h-4 ml-1 animate-pulse align-middle ${
              isLight ? 'bg-cyan-600' : 'bg-cyan-400'
            }`} />
          </div>
        </div>
      )}

      {/* Loading Spinner when awaiting first token */}
      {isLoading && !streamingContent && (
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-mono max-w-fit ${
            isLight
              ? 'bg-slate-100 border-slate-200 text-cyan-800'
              : 'bg-slate-900/70 border-slate-800 text-cyan-300'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-500" />
          <span>{language === 'bn' ? 'অ্যানাটমিক্যাল মডেল বিশ্লেষণ হচ্ছে...' : 'Consulting anatomical model...'}</span>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
