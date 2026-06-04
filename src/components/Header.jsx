export default function Header({ status = "ready" }) {
  return (
    <header className="flex items-center justify-between px-8 py-4 border-b border-yellow-900/40">
      <div className="font-mono text-sm font-bold tracking-widest text-yellow-500 uppercase">
        Rate<span className="text-white/20">/</span>My
        <span className="text-white/20">/</span>Stack
      </div>
      <div className="flex items-center gap-2 text-xs text-white/30 tracking-widest font-mono">
        <span className={`w-2 h-2 rounded-full ${
          status === "running"
            ? "bg-yellow-400 animate-pulse"
            : "bg-green-400 animate-pulse"
        }`} />
        4 models · {status === "running" ? "benchmark running..." : "ready"}
      </div>
    </header>
  );
}