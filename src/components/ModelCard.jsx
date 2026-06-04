export default function ModelCard({ model, result, isWinner, persona }) {
  const maxLatency = 2000;
  const latencyPct = Math.min((result.latency / maxLatency) * 100, 100);

  const verdictStyles = {
    go: "text-green-400 border-green-400/30 bg-green-400/10",
    warn: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
    no: "text-red-400 border-red-400/30 bg-red-400/10",
  };

  const verdictLabel = {
    go: "✓ GO",
    warn: "⚠ REVIEW",
    no: "✕ NO-GO",
  };

  return (
    <div
      className="relative rounded-lg p-4 border bg-[#131620]"
      style={{
        borderColor: isWinner ? model.color : "rgba(232,228,216,0.1)",
      }}
    >
      {isWinner && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-lg"
          style={{ background: model.color }}
        />
      )}

      {isWinner && (
        <span className="absolute top-3 right-3 text-[9px] tracking-widest px-2 py-0.5 rounded font-mono"
          style={{ background: "rgba(212,170,80,0.15)", color: model.color }}>
          RECOMMENDED
        </span>
      )}

      <div
        className="font-bold text-sm mb-3 font-mono tracking-wide"
        style={{ color: model.color }}
      >
        {model.label}
      </div>

      <div className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[10px] tracking-widest font-mono mb-4 ${verdictStyles[result.verdict]}`}>
        {verdictLabel[result.verdict]}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[11px]">
          <span className="text-white/30 tracking-wider">LATENCY</span>
          <span className="text-white/70">{result.latency}ms</span>
        </div>
        <div className="h-1 bg-white/5 rounded overflow-hidden">
          <div
            className="h-full rounded transition-all duration-500"
            style={{ width: `${latencyPct}%`, background: model.color }}
          />
        </div>

        <div className="flex justify-between text-[11px] pt-1">
          <span className="text-white/30 tracking-wider">COST / CALL</span>
          <span className="text-white/70">${result.cost.toFixed(5)}</span>
        </div>

        <div className="flex justify-between text-[11px]">
          <span className="text-white/30 tracking-wider">OUTPUT TOKENS</span>
          <span className="text-white/70">{result.outputTokens}</span>
        </div>

        {persona === "eng" && (
          <>
            <div className="flex justify-between text-[11px]">
              <span className="text-white/30 tracking-wider">$/1K IN</span>
              <span className="text-white/70">${model.costPer1kIn}</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-white/30 tracking-wider">SCORE</span>
              <span className="text-white/70">{(result.composite * 100).toFixed(0)}/100</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}