import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MODELS } from "../data/models";
import { TEMPLATES, MOCK_RESPONSES } from "../data/templates";
import Header from "../components/Header";

function estimateTokens(text) {
  return Math.ceil(text.split(/\s+/).length * 1.35);
}

function calcCost(model, inputTokens, outputTokens) {
  return (
    (inputTokens / 1000) * model.costPer1kIn +
    (outputTokens / 1000) * model.costPer1kOut
  );
}

function mockLatency(model) {
  return model.latencyBase + Math.floor(Math.random() * model.latencyVar);
}

export default function Landing() {
  const navigate = useNavigate();
  const [persona, setPersona] = useState("pm");
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [promptError, setPromptError] = useState(false);
  const [status, setStatus] = useState("ready");
  const [modelProgress, setModelProgress] = useState({});
  const promptRef = useRef(null);

  function selectTemplate(key) {
    setActiveTemplate(key);
    setPrompt(TEMPLATES[key].prompt);
    setPromptError(false);
  }

  async function runBenchmark() {
    if (!prompt.trim()) {
      setPromptError(true);
      promptRef.current?.focus();
      return;
    }

    setStatus("running");
    setModelProgress({});

    const inputTokens = estimateTokens(prompt);
    const collected = {};
    const templateKey = activeTemplate || "fraud_detect";

    for (const model of MODELS) {
      setModelProgress((p) => ({ ...p, [model.id]: "running" }));
      await new Promise((r) => setTimeout(r, 400 + Math.random() * 600));

      const simLatency = mockLatency(model);
      const mockBank = MOCK_RESPONSES[templateKey] || MOCK_RESPONSES["fraud_detect"];
      const simResponse = mockBank[model.id] || `Simulated ${model.label} response.`;
      const simOut = estimateTokens(simResponse);

      collected[model.id] = {
        response: simResponse,
        latency: simLatency,
        inputTokens,
        outputTokens: simOut,
        cost: calcCost(model, inputTokens, simOut),
      };

      setModelProgress((p) => ({ ...p, [model.id]: "done" }));
    }

    // Score & verdict
    const maxLatency = Math.max(...Object.values(collected).map((r) => r.latency));
    const minCost = Math.min(...Object.values(collected).map((r) => r.cost));

    const scored = MODELS.map((model) => {
      const r = collected[model.id];
      const latencyScore = 1 - r.latency / (maxLatency * 1.2);
      const costScore = minCost / r.cost;
      const composite = latencyScore * 0.4 + costScore * 0.6;

      let verdict = "go";
      if (composite < 0.35) verdict = "no";
      else if (composite < 0.6) verdict = "warn";

      return { ...model, ...r, composite, verdict };
    });

    const winner = [...scored].sort((a, b) => b.composite - a.composite)[0];

    navigate("/results", {
      state: { scored, winner: winner.id, prompt, persona },
    });
  }

  return (
    <div className="min-h-screen bg-[#0d0f14]">
      <Header status={status} />

      {status === "ready" && (
        <div className="max-w-2xl mx-auto px-6 py-12">
          <p className="text-[10px] tracking-[0.2em] text-yellow-500 uppercase mb-4">
            LLM Cost & Latency Benchmarker — Fintech Edition
          </p>
          <h1 className="font-mono text-4xl font-bold leading-tight text-white mb-3">
            Which AI model is worth
            <br />
            your <span className="text-yellow-500">API budget?</span>
          </h1>
          <p className="text-sm text-white/40 leading-relaxed mb-10 font-mono font-light">
            Fire a prompt at GPT-4o, Claude, Gemini & Llama simultaneously.
            Get cost, latency, and accuracy side-by-side with a go/no-go
            verdict — tailored to your role.
          </p>

          <p className="text-[10px] tracking-[0.2em] text-white/25 uppercase mb-3">
            01 — Choose your view
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { id: "pm", role: "Product", name: "Fintech PM", desc: "Plain-English verdict.\nCost per transaction." },
              { id: "eng", role: "Engineering", name: "AI Engineer", desc: "Token counts, p50/p95.\nRaw cost tables." },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setPersona(p.id)}
                className={`relative text-left p-4 rounded-lg border transition-all duration-150 overflow-hidden ${
                  persona === p.id
                    ? "border-yellow-500 bg-yellow-500/10"
                    : "border-white/10 bg-white/[0.02] hover:border-yellow-500/40"
                }`}
              >
                {persona === p.id && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-yellow-500" />
                )}
                <div className="text-[9px] tracking-[0.18em] text-yellow-500 uppercase mb-1">{p.role}</div>
                <div className="font-mono font-bold text-sm text-white mb-1">{p.name}</div>
                <div className="text-[11px] text-white/35 font-light leading-relaxed whitespace-pre-line">{p.desc}</div>
              </button>
            ))}
          </div>

          <p className="text-[10px] tracking-[0.2em] text-white/25 uppercase mb-3">
            02 — Pick a scenario or write your own
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {Object.entries(TEMPLATES).map(([key, val]) => (
              <button
                key={key}
                onClick={() => selectTemplate(key)}
                className={`px-3 py-1.5 text-[11px] rounded border font-mono transition-all duration-100 ${
                  activeTemplate === key
                    ? "border-yellow-500/50 text-yellow-500 bg-yellow-500/07"
                    : "border-white/10 text-white/35 hover:border-yellow-500/35 hover:text-yellow-500/70"
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>
          <textarea
            ref={promptRef}
            value={prompt}
            onChange={(e) => { setPrompt(e.target.value); setPromptError(false); }}
            placeholder="Enter a prompt to benchmark..."
            className={`w-full bg-white/[0.03] border rounded-lg px-4 py-3 font-mono text-xs text-white/80 resize-none h-24 outline-none transition-colors placeholder:text-white/20 mb-8 ${
              promptError ? "border-red-400/50" : "border-white/10 focus:border-yellow-500/40"
            }`}
          />

          <p className="text-[10px] tracking-[0.2em] text-white/25 uppercase mb-3">
            03 — Models in this run
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {MODELS.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded border text-[10px] font-mono tracking-wider"
                style={{ color: m.color, borderColor: m.border, background: m.bg }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
                {m.label}
              </div>
            ))}
          </div>

          <button
            onClick={runBenchmark}
            className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-[#0d0f14] font-mono font-bold text-sm tracking-widest uppercase rounded-lg transition-all duration-150 hover:-translate-y-0.5"
          >
            Run Benchmark →
          </button>

          <div className="flex gap-8 pt-6 mt-6 border-t border-yellow-500/10">
            {[
              { val: "4", label: "Models" },
              { val: "~3s", label: "Avg run" },
              { val: "12", label: "Metrics" },
              { val: "Free", label: "No key needed" },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-mono font-bold text-lg text-yellow-500">{s.val}</div>
                <div className="text-[9px] tracking-widest text-white/25 uppercase mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {status === "running" && (
        <div className="max-w-2xl mx-auto px-6 py-12">
          <h2 className="font-mono text-xl font-bold text-yellow-500 mb-2">
            Benchmark running...
          </h2>
          <p className="text-xs text-white/35 font-mono mb-8 font-light">
            All 4 models are simulated with realistic fintech response data.
          </p>
          <div className="space-y-3">
            {MODELS.map((m) => {
              const s = modelProgress[m.id] || "queued";
              const pct = s === "done" ? 100 : s === "running" ? 55 : 0;
              return (
                <div
                  key={m.id}
                  className={`p-4 rounded-lg border bg-[#131620] ${
                    s === "done" ? "border-green-400/25" : "border-white/10"
                  }`}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-mono text-xs font-medium" style={{ color: m.color }}>
                      {m.label}
                    </span>
                    <span className={`font-mono text-[11px] ${
                      s === "done" ? "text-green-400" : s === "running" ? "text-yellow-400" : "text-white/25"
                    }`}>
                      {s === "done" ? "✓ done" : s === "running" ? "running..." : "queued"}
                    </span>
                  </div>
                  <div className="h-0.5 bg-white/5 rounded overflow-hidden">
                    <div
                      className="h-full rounded transition-all duration-500"
                      style={{ width: `${pct}%`, background: m.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}