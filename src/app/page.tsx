"use client";

import { useState } from "react";

const THEME = {
  bg: "bg-gradient-to-br from-red-950 via-slate-900 to-black",
  card: "bg-slate-900/80 border border-red-500/30",
  accent: "text-red-400",
  accentBg: "bg-red-500 hover:bg-red-400",
  input: "bg-slate-800/80 border-slate-700 text-white placeholder-slate-500 focus:border-red-500 focus:ring-red-500/30",
  label: "text-slate-300",
};

export default function WinLossAnalysisPage() {
  const [form, setForm] = useState({ dealOutcome: "", product: "", competitor: "", dealValue: "", salesStage: "", salesRep: "", lossReason: "", winReason: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${THEME.bg} text-white p-6`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-5xl">🔍</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
              AI Win/Loss Analysis Generator
            </h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Generate a comprehensive win/loss analysis report in seconds — deal timelines, root cause analysis, competitive intelligence, rep performance assessment, coaching recommendations, and action items.
          </p>
        </div>

        <div className={`${THEME.card} rounded-2xl p-8 mb-8 shadow-2xl shadow-red-900/20`}>
          <h2 className={`text-lg font-semibold ${THEME.accent} mb-6 flex items-center gap-2`}>
            <span>📋</span> Enter Deal Details
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Deal Outcome</label>
                <select name="dealOutcome" value={form.dealOutcome} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select outcome...</option>
                  <option value="Loss">Loss (lost to competitor)</option>
                  <option value="Win">Win (closed successfully)</option>
                  <option value="No Decision">No Decision (deal stalled/cancelled)</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Product / Solution</label>
                <input name="product" value={form.product} onChange={handleChange} placeholder="e.g. Enterprise workflow automation platform" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Deal Value</label>
                <input name="dealValue" value={form.dealValue} onChange={handleChange} placeholder="e.g. $120,000 ARR" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Competitor (if applicable)</label>
                <input name="competitor" value={form.competitor} onChange={handleChange} placeholder="e.g. Competitor X (incumbent vendor)" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Sales Stage Lost/Won</label>
                <select name="salesStage" value={form.salesStage} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select stage...</option>
                  <option value="Discovery">Discovery</option>
                  <option value="Qualification">Qualification</option>
                  <option value="Demo / Technical Evaluation">Demo / Technical Evaluation</option>
                  <option value="Proposal / Pricing">Proposal / Pricing</option>
                  <option value="Contract Negotiation">Contract Negotiation</option>
                  <option value="Final Stage">Final Stage</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Sales Rep Name</label>
                <input name="salesRep" value={form.salesRep} onChange={handleChange} placeholder="e.g. Account Executive: Sarah Chen" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Reason for Loss (if applicable)</label>
              <textarea
                name="lossReason"
                value={form.lossReason}
                onChange={handleChange}
                rows={3}
                placeholder="e.g. Price too high vs. incumbent; competitor had 3-year existing relationship; no executive sponsor..."
                className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Reason for Win (if applicable)</label>
              <textarea
                name="winReason"
                value={form.winReason}
                onChange={handleChange}
                rows={3}
                placeholder="e.g. Strong champion in engineering; unique AI feature no competitor had; smooth implementation reputation..."
                className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                loading ? "bg-slate-700 text-slate-400 cursor-not-allowed" : `${THEME.accentBg} text-white shadow-lg shadow-red-500/30 hover:shadow-red-400/50`
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing the deal...
                </span>
              ) : (
                "⚡ Generate Win/Loss Analysis"
              )}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {result && (
          <div className={`${THEME.card} rounded-2xl p-8 shadow-2xl shadow-red-900/20`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${THEME.accent} flex items-center gap-2`}>
                <span>📄</span> Win/Loss Analysis Report
              </h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-slate-400 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg border border-slate-700 hover:border-red-500/50">
                📋 Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-slate-600 text-sm">
          Powered by DeepSeek · Built with OpenAI SDK + Next.js
        </div>
      </div>
    </div>
  );
}
