import { ORGAN_PROMPT_MAP } from '../../services/ollamaService';
import { Send } from 'lucide-react';

/** The input at the bottom of the chat. */
export function ChatInput({
  activeOrgan,
  handleClearChat,
  handleSendMessage,
  input,
  isLight,
  isLoading,
  language,
  setInput,
}) {
  return (
    <div
      className={`p-3 border-t transition-colors ${
        isLight ? 'border-slate-200 bg-slate-50/95' : 'border-slate-800 bg-slate-900/90'
      }`}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === 'bn'
                ? `অর্গান সম্পর্কে যে কোনো প্রশ্ন লিখুন (${ORGAN_PROMPT_MAP[activeOrgan]?.nameBn || 'হৃৎপিণ্ড'})...`
                : `Ask any question about ${ORGAN_PROMPT_MAP[activeOrgan]?.nameEn || 'vital organs'}...`
            }
            disabled={isLoading}
            className={`w-full pl-3 pr-8 py-2.5 rounded-xl border text-xs sm:text-sm outline-none transition-all ${
              isLight
                ? 'bg-white border-slate-300 text-slate-800 placeholder-slate-400 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30'
                : 'bg-slate-950 border-slate-700/80 text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30'
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-[0_0_15px_rgba(0,240,255,0.4)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          title="Send Message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div
        className={`flex items-center justify-between mt-2 px-1 text-[10px] font-mono ${
          isLight ? 'text-slate-500' : 'text-slate-500'
        }`}
      >
        <span>Supported: বাংলা, English, Banglish</span>
        <button
          onClick={handleClearChat}
          className={`transition-colors cursor-pointer ${
            isLight ? 'hover:text-slate-800' : 'hover:text-slate-300'
          }`}
        >
          {language === 'bn' ? 'হিস্ট্রি মুছুন' : 'Clear History'}
        </button>
      </div>
    </div>
  );
}
