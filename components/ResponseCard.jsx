import { BlurText } from "./BlurText";
export const ResponseCard = ({ text, revealed }) => (
  <div className="mt-6 rounded-2xl border border-indigo-100 bg-white/60 backdrop-blur-sm p-5 shadow-sm">
    <div className="flex items-center gap-2 mb-3">
      <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4" stroke="white" strokeWidth="1.2" />
          <path d="M3 5h4M5 3v4" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      <span className="text-xs font-medium text-indigo-400 tracking-widest uppercase">Gemini</span>
    </div>
    <p className="text-sm leading-relaxed text-slate-700 font-light" style={{ fontFamily: "'Lora', serif" }}>
      <BlurText text={text} isRevealed={revealed} charDelay={8} />
    </p>
  </div>
);