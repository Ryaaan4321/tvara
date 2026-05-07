"use client"
import { ResponseCard } from "@/components/ResponseCard";
import { MagnetLines } from "@/components/MagneticLines";
import { BlurText } from "@/components/BlurText";
import { TypingDots } from "@/components/TypingDots";
import { useState } from "react";
import { useRef } from "react";
export default function Page() {
const ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
  const [apiKey, setApiKey] = useState("");
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [keyVisible, setKeyVisible] = useState(false);
  const textareaRef = useRef(null);
 
  const ask = async () => {
    if (!prompt.trim() || !apiKey.trim()) return;
    setLoading(true);
    setError("");
    setResponse("");
    setRevealed(false);
 
    try {
      const res = await fetch(`${ENDPOINT}?key=${apiKey.trim()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || "API error");
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response.";
      setResponse(text);
      setTimeout(() => setRevealed(true), 80);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
 
  const handleKey = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) ask();
  };
 
  return (
    <div
      className="min-h-screen bg-slate-50 flex flex-col items-center justify-start px-4 py-16"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Lora:ital,wght@0,400;1,400&display=swap');
        * { box-sizing: border-box; }
      `}</style>
 
      {/* Magnet Lines header strip */}
      <div className="w-full max-w-xl h-24 mb-8 rounded-2xl overflow-hidden border border-slate-100 bg-white/40 backdrop-blur-sm">
        <MagnetLines rows={5} cols={22} strength={50} radius={100} lineLen={18} />
      </div>
 
      <div className="w-full max-w-xl">
        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-light text-slate-800 tracking-tight mb-1">
            Ask <em style={{ fontFamily: "'Lora', serif" }}>Gemini</em>
          </h1>
          <p className="text-sm text-slate-400">Powered by Gemini 2.0 Flash</p>
        </div>
 
        {/* API Key */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-1.5">
            API Key
          </label>
          <div className="relative">
            <input
              type={keyVisible ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your Google AI Studio key…"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-10 text-sm text-slate-700 placeholder-slate-300 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition"
            />
            <button
              onClick={() => setKeyVisible((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {keyVisible
                  ? <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
                  : <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                }
              </svg>
            </button>
          </div>
        </div>
 
        {/* Prompt */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-1.5">
            Prompt
          </label>
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKey}
            rows={4}
            placeholder="What would you like to know?  (⌘↵ to send)"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 placeholder-slate-300 outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 transition resize-none leading-relaxed"
          />
        </div>
 
        {/* Button */}
        <button
          onClick={ask}
          disabled={loading || !prompt.trim() || !apiKey.trim()}
          className="w-full rounded-xl bg-indigo-500 hover:bg-indigo-600 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium py-3 transition-all duration-150"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <TypingDots /> Thinking…
            </span>
          ) : (
            "Ask Gemini"
          )}
        </button>
 
        {/* Error */}
        {error && (
          <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}
 
        {/* Response */}
        {response && <ResponseCard text={response} revealed={revealed} />}
      </div>
    </div>
  );
}