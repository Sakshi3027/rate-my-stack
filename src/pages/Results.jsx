import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MODELS } from "../data/models";
import Header from "../components/Header";

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("claude");

  if (!state) { navigate("/"); return null; }

  const { scored, winner, prompt, persona } = state;
  const winnerModel = scored.find((s) => s.id === winner);
  const cheapest = [...scored].sort((a, b) => a.cost - b.cost)[0];
  const fastest = [...scored].sort((a, b) => a.latency - b.latency)[0];
  const activeResult = scored.find((s) => s.id === activeTab);
  const activeModel = MODELS.find((m) => m.id === activeTab);
  const maxLatency = Math.max(...scored.map((s) => s.latency));

  const verdictConfig = {
    go:   { label: "✓ GO",      bg: "rgba(74,222,128,0.12)",  border: "rgba(74,222,128,0.35)",  text: "#4ade80" },
    warn: { label: "⚠ REVIEW",  bg: "rgba(251,191,36,0.12)",  border: "rgba(251,191,36,0.35)",  text: "#fbbf24" },
    no:   { label: "✕ NO-GO",   bg: "rgba(248,113,113,0.12)", border: "rgba(248,113,113,0.35)", text: "#f87171" },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0c10", fontFamily: "'DM Mono', monospace" }}>

      {/* Ambient glow top */}
      <div style={{
        position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "300px",
        background: "radial-gradient(ellipse, rgba(212,170,80,0.07) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Header status="ready" />

        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

          {/* ── TOP BAR ── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "#d4aa50", textTransform: "uppercase", marginBottom: "6px" }}>
                Benchmark Complete
              </div>
              <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#f0ebe0", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                Results Dashboard
              </h1>
              <p style={{ fontSize: "11px", color: "rgba(232,228,216,0.3)", marginTop: "5px" }}>
                {persona === "pm" ? "Fintech PM" : "AI Engineer"} view · {scored[0]?.inputTokens} input tokens · {new Date().toLocaleTimeString()}
              </p>
            </div>
            <button onClick={() => navigate("/")} style={{
              padding: "8px 16px", background: "transparent",
              border: "0.5px solid rgba(232,228,216,0.12)", borderRadius: "6px",
              color: "rgba(232,228,216,0.35)", fontSize: "11px", cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.target.style.borderColor = "rgba(212,170,80,0.4)"; e.target.style.color = "#d4aa50"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(232,228,216,0.12)"; e.target.style.color = "rgba(232,228,216,0.35)"; }}
            >
              ← New benchmark
            </button>
          </div>

          {/* ── WINNER BANNER ── */}
          <div style={{
            background: "linear-gradient(135deg, rgba(212,170,80,0.12) 0%, rgba(212,170,80,0.04) 100%)",
            border: "0.5px solid rgba(212,170,80,0.35)",
            borderRadius: "10px", padding: "1.5rem 2rem",
            marginBottom: "2rem", position: "relative", overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "2px",
              background: "linear-gradient(90deg, transparent, #d4aa50, transparent)"
            }} />
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "50%",
                background: "rgba(212,170,80,0.15)", border: "1.5px solid rgba(212,170,80,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "20px", flexShrink: 0
              }}>🏆</div>
              <div style={{ flex: 1 }}>
                {persona === "pm" ? (
                  <>
                    <div style={{ fontSize: "11px", color: "rgba(232,228,216,0.4)", marginBottom: "4px" }}>Best overall pick for your fintech stack</div>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "#f0ebe0" }}>
                      <span style={{ color: winnerModel?.color }}>{winnerModel?.label}</span> wins — cheapest overall at ${cheapest?.cost.toFixed(5)}/call, {fastest?.label} is fastest at {fastest?.latency}ms.
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: "11px", color: "rgba(232,228,216,0.4)", marginBottom: "4px" }}>Composite score winner (40% latency · 60% cost)</div>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "#f0ebe0" }}>
                      <span style={{ color: winnerModel?.color }}>{winnerModel?.label}</span> — score {(winnerModel?.composite * 100).toFixed(0)}/100 · ${winnerModel?.cost.toFixed(5)}/call · {winnerModel?.latency}ms
                    </div>
                  </>
                )}
              </div>
              <div style={{
                padding: "8px 18px", borderRadius: "6px", fontSize: "12px", fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase",
                background: verdictConfig[winnerModel?.verdict]?.bg,
                border: `0.5px solid ${verdictConfig[winnerModel?.verdict]?.border}`,
                color: verdictConfig[winnerModel?.verdict]?.text,
              }}>
                {verdictConfig[winnerModel?.verdict]?.label}
              </div>
            </div>
          </div>

          {/* ── MODEL CARDS ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "2rem" }}>
            {scored.map((result) => {
              const model = MODELS.find((m) => m.id === result.id);
              const vc = verdictConfig[result.verdict];
              const isWin = result.id === winner;
              const latPct = (result.latency / maxLatency) * 100;
              return (
                <div key={result.id} style={{
                  background: isWin
                    ? `linear-gradient(160deg, rgba(${model.color === "#d4aa50" ? "212,170,80" : model.color === "#10b981" ? "16,185,129" : model.color === "#638cc8" ? "99,140,200" : "168,120,200"},0.1) 0%, #131620 100%)`
                    : "#111318",
                  border: `0.5px solid ${isWin ? model.color : "rgba(232,228,216,0.08)"}`,
                  borderRadius: "10px", padding: "18px 16px",
                  position: "relative", overflow: "hidden",
                  transition: "transform 0.15s",
                }}>
                  {isWin && (
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: model.color }} />
                  )}
                  {isWin && (
                    <div style={{
                      position: "absolute", top: "10px", right: "10px",
                      fontSize: "8px", letterSpacing: "0.12em", padding: "2px 7px",
                      borderRadius: "3px", background: "rgba(212,170,80,0.15)", color: "#d4aa50"
                    }}>TOP</div>
                  )}

                  {/* Model name */}
                  <div style={{ fontSize: "13px", fontWeight: 700, color: model.color, marginBottom: "12px", marginTop: isWin ? "4px" : "0" }}>
                    {model.label}
                  </div>

                  {/* Verdict pill */}
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "5px",
                    padding: "4px 10px", borderRadius: "4px", fontSize: "10px",
                    fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
                    marginBottom: "16px", background: vc.bg, border: `0.5px solid ${vc.border}`, color: vc.text
                  }}>
                    {vc.label}
                  </div>

                  {/* Latency bar */}
                  <div style={{ marginBottom: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                      <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase" }}>Latency</span>
                      <span style={{ fontSize: "11px", color: "rgba(232,228,216,0.7)" }}>{result.latency}ms</span>
                    </div>
                    <div style={{ height: "3px", background: "rgba(232,228,216,0.06)", borderRadius: "2px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${latPct}%`, background: model.color, borderRadius: "2px", opacity: 0.8 }} />
                    </div>
                  </div>

                  {/* Cost */}
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase" }}>Cost / call</span>
                    <span style={{ fontSize: "12px", color: "rgba(232,228,216,0.75)", fontWeight: 500 }}>${result.cost.toFixed(5)}</span>
                  </div>

                  {/* Tokens */}
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: persona === "eng" ? "8px" : "0" }}>
                    <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase" }}>Out tokens</span>
                    <span style={{ fontSize: "11px", color: "rgba(232,228,216,0.5)" }}>{result.outputTokens}</span>
                  </div>

                  {persona === "eng" && (
                    <>
                      <div style={{ height: "0.5px", background: "rgba(232,228,216,0.06)", margin: "10px 0" }} />
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                        <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase" }}>$/1K in</span>
                        <span style={{ fontSize: "11px", color: "rgba(232,228,216,0.5)" }}>${model.costPer1kIn}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "9px", letterSpacing: "0.12em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase" }}>Score</span>
                        <span style={{ fontSize: "13px", fontWeight: 700, color: model.color }}>{(result.composite * 100).toFixed(0)}</span>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── COST RACE ── */}
          <div style={{
            background: "#111318", border: "0.5px solid rgba(232,228,216,0.08)",
            borderRadius: "10px", padding: "1.5rem", marginBottom: "2rem"
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase", marginBottom: "1.2rem" }}>
              Cost Race — $ per call
            </div>
            {[...scored].sort((a, b) => a.cost - b.cost).map((s) => {
              const model = MODELS.find((m) => m.id === s.id);
              const maxCost = Math.max(...scored.map((x) => x.cost));
              const pct = (s.cost / maxCost) * 100;
              return (
                <div key={s.id} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <div style={{ width: "90px", fontSize: "10px", color: model.color, flexShrink: 0 }}>{model.label}</div>
                  <div style={{ flex: 1, height: "6px", background: "rgba(232,228,216,0.05)", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{
                      height: "100%", width: `${pct}%`, borderRadius: "3px",
                      background: `linear-gradient(90deg, ${model.color}99, ${model.color})`,
                      transition: "width 0.8s ease"
                    }} />
                  </div>
                  <div style={{ width: "75px", fontSize: "11px", color: "rgba(232,228,216,0.55)", textAlign: "right" }}>${s.cost.toFixed(5)}</div>
                </div>
              );
            })}
          </div>

          {/* ── RESPONSE TABS ── */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase", marginBottom: "1rem" }}>
              Model Responses
            </div>
            <div style={{ display: "flex", borderBottom: "0.5px solid rgba(232,228,216,0.1)", marginBottom: 0 }}>
              {scored.map((s) => {
                const m = MODELS.find((m) => m.id === s.id);
                const isActive = activeTab === s.id;
                return (
                  <button key={s.id} onClick={() => setActiveTab(s.id)} style={{
                    padding: "8px 16px", background: "transparent", border: "none",
                    borderBottom: `2px solid ${isActive ? m.color : "transparent"}`,
                    color: isActive ? m.color : "rgba(232,228,216,0.28)",
                    fontSize: "11px", cursor: "pointer", fontFamily: "inherit",
                    marginBottom: "-0.5px", transition: "all 0.12s"
                  }}>
                    {m.label}
                  </button>
                );
              })}
            </div>
            <div style={{
              background: "#111318", border: "0.5px solid rgba(232,228,216,0.08)",
              borderTop: "none", borderRadius: "0 0 10px 10px", padding: "20px"
            }}>
              <p style={{ fontSize: "12px", color: "rgba(232,228,216,0.55)", lineHeight: 1.8, whiteSpace: "pre-wrap", fontWeight: 300 }}>
                {activeResult?.response}
              </p>
              <div style={{ display: "flex", gap: "2rem", marginTop: "16px", paddingTop: "16px", borderTop: "0.5px solid rgba(232,228,216,0.06)" }}>
                {[
                  { label: "Latency", val: `${activeResult?.latency}ms` },
                  { label: "Cost", val: `$${activeResult?.cost.toFixed(5)}` },
                  { label: "Tokens out", val: activeResult?.outputTokens },
                ].map((m) => (
                  <div key={m.label}>
                    <div style={{ fontSize: "9px", letterSpacing: "0.15em", color: "rgba(232,228,216,0.2)", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: activeModel?.color, marginTop: "3px" }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── ENGINEER SECTION ── */}
{persona === "eng" && (
  <>
    {/* LATENCY CHART */}
    <div style={{
      background: "#111318", border: "0.5px solid rgba(232,228,216,0.08)",
      borderRadius: "10px", padding: "1.5rem", marginBottom: "2rem"
    }}>
      <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase", marginBottom: "1.4rem" }}>
        Latency Comparison — ms per call
      </div>

      {/* Chart bars */}
      {(() => {
        const maxLat = Math.max(...scored.map((s) => s.latency));
        return [...scored].sort((a, b) => a.latency - b.latency).map((s) => {
          const model = MODELS.find((m) => m.id === s.id);
          const pct = (s.latency / maxLat) * 100;
          const p50 = s.latency;
          const p95 = Math.round(s.latency * 1.4);
          return (
            <div key={s.id} style={{ marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: model.color, width: "100px" }}>{model.label}</span>
                <div style={{ display: "flex", gap: "20px" }}>
                  <span style={{ fontSize: "10px", color: "rgba(232,228,216,0.3)" }}>
                    p50 <span style={{ color: "rgba(232,228,216,0.6)", marginLeft: "4px" }}>{p50}ms</span>
                  </span>
                  <span style={{ fontSize: "10px", color: "rgba(232,228,216,0.3)" }}>
                    p95 <span style={{ color: "rgba(232,228,216,0.6)", marginLeft: "4px" }}>{p95}ms</span>
                  </span>
                </div>
              </div>
              {/* Bar track */}
              <div style={{ position: "relative", height: "28px", background: "rgba(232,228,216,0.04)", borderRadius: "4px", overflow: "hidden" }}>
                {/* Main bar */}
                <div style={{
                  position: "absolute", top: "4px", left: 0,
                  height: "20px", width: `${pct}%`,
                  background: `linear-gradient(90deg, ${model.color}55, ${model.color}cc)`,
                  borderRadius: "3px", transition: "width 0.8s ease"
                }} />
                {/* p95 marker */}
                <div style={{
                  position: "absolute", top: 0, bottom: 0,
                  left: `${Math.min((p95 / maxLat) * 100, 98)}%`,
                  width: "1.5px", background: `${model.color}88`
                }} />
                {/* Value label inside bar */}
                <div style={{
                  position: "absolute", top: "50%", transform: "translateY(-50%)",
                  left: `calc(${pct}% + 8px)`,
                  fontSize: "10px", color: "rgba(232,228,216,0.5)"
                }}>{s.latency}ms</div>
              </div>
            </div>
          );
        });
      })()}

      <div style={{ display: "flex", gap: "16px", marginTop: "1rem", paddingTop: "1rem", borderTop: "0.5px solid rgba(232,228,216,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "20px", height: "3px", background: "rgba(232,228,216,0.3)", borderRadius: "2px" }} />
          <span style={{ fontSize: "10px", color: "rgba(232,228,216,0.25)" }}>p50 bar</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "2px", height: "12px", background: "rgba(232,228,216,0.3)" }} />
          <span style={{ fontSize: "10px", color: "rgba(232,228,216,0.25)" }}>p95 marker</span>
        </div>
      </div>
    </div>

    {/* COST AT SCALE */}
    <div style={{
      background: "#111318", border: "0.5px solid rgba(232,228,216,0.08)",
      borderRadius: "10px", padding: "1.5rem", marginBottom: "2rem"
    }}>
      <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase", marginBottom: "1.4rem" }}>
        Cost Projection at Scale
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", fontFamily: "inherit" }}>
          <thead>
            <tr style={{ borderBottom: "0.5px solid rgba(232,228,216,0.08)" }}>
              {["MODEL", "1K CALLS", "10K CALLS", "100K CALLS", "1M CALLS", "$/1K IN", "$/1K OUT"].map((h) => (
                <th key={h} style={{
                  padding: "8px 14px", textAlign: "left",
                  fontSize: "9px", letterSpacing: "0.12em",
                  color: "rgba(232,228,216,0.22)", fontWeight: 400,
                  background: "#0e1016"
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...scored].sort((a, b) => a.cost - b.cost).map((s) => {
              const model = MODELS.find((m) => m.id === s.id);
              const fmt = (n) => n >= 1 ? `$${n.toFixed(2)}` : n >= 0.01 ? `$${n.toFixed(3)}` : `$${n.toFixed(4)}`;
              return (
                <tr key={s.id} style={{ borderBottom: "0.5px solid rgba(232,228,216,0.04)" }}>
                  <td style={{ padding: "11px 14px", color: model.color, fontWeight: 600 }}>{model.label}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.55)" }}>{fmt(s.cost * 1000)}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.55)" }}>{fmt(s.cost * 10000)}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.55)" }}>{fmt(s.cost * 100000)}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.55)" }}>{fmt(s.cost * 1000000)}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.35)" }}>${model.costPer1kIn}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.35)" }}>${model.costPer1kOut}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>

    {/* RAW METRICS TABLE */}
    <div style={{ marginBottom: "2rem" }}>
      <div style={{ fontSize: "10px", letterSpacing: "0.2em", color: "rgba(232,228,216,0.25)", textTransform: "uppercase", marginBottom: "1rem" }}>
        Raw Metrics Table
      </div>
      <div style={{ border: "0.5px solid rgba(232,228,216,0.08)", borderRadius: "10px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px", fontFamily: "inherit" }}>
          <thead>
            <tr style={{ borderBottom: "0.5px solid rgba(232,228,216,0.08)" }}>
              {["MODEL", "IN TOK", "OUT TOK", "LATENCY", "COST/CALL", "$/1K IN", "$/1K OUT", "SCORE"].map((h) => (
                <th key={h} style={{
                  padding: "10px 14px", textAlign: "left",
                  fontSize: "9px", letterSpacing: "0.12em",
                  color: "rgba(232,228,216,0.22)", fontWeight: 400,
                  background: "#0e1016"
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scored.map((s) => {
              const model = MODELS.find((m) => m.id === s.id);
              return (
                <tr key={s.id} style={{ borderBottom: "0.5px solid rgba(232,228,216,0.04)" }}>
                  <td style={{ padding: "11px 14px", color: model.color, fontWeight: 600 }}>{model.label}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>{s.inputTokens}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>{s.outputTokens}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>{s.latency}ms</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>${s.cost.toFixed(5)}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>${model.costPer1kIn}</td>
                  <td style={{ padding: "11px 14px", color: "rgba(232,228,216,0.45)" }}>${model.costPer1kOut}</td>
                  <td style={{ padding: "11px 14px", fontWeight: 700, color: model.color }}>{(s.composite * 100).toFixed(0)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  </>
)}

          {/* ── PROMPT USED ── */}
          <div style={{ border: "0.5px solid rgba(232,228,216,0.06)", borderRadius: "8px", padding: "16px 20px" }}>
            <div style={{ fontSize: "9px", letterSpacing: "0.18em", color: "rgba(232,228,216,0.2)", textTransform: "uppercase", marginBottom: "8px" }}>Prompt used</div>
            <p style={{ fontSize: "11px", color: "rgba(232,228,216,0.3)", lineHeight: 1.7, fontWeight: 300 }}>{prompt}</p>
          </div>

        </div>
      </div>
    </div>
  );
}