const FLOATING_SYMBOLS = [
  { text: "π", top: "15%", left: "8%", size: "text-2xl", delay: "0s", duration: "6s" },
  { text: "∫ dx", top: "28%", right: "10%", size: "text-xl", delay: "1.5s", duration: "8s" },
  { text: "</>", top: "65%", left: "5%", size: "text-2xl", delay: "0.8s", duration: "7s" },
  { text: "√x²", top: "78%", right: "8%", size: "text-2xl", delay: "2.2s", duration: "9s" },
  { text: "{ }", top: "45%", left: "12%", size: "text-xl", delay: "3s", duration: "7.5s" },
  { text: "E=mc²", top: "20%", right: "25%", size: "text-lg", delay: "1.2s", duration: "6.5s" },
  { text: "f(x)", top: "85%", left: "20%", size: "text-xl", delay: "2.5s", duration: "8.5s" },
  { text: "∞", top: "50%", right: "6%", size: "text-3xl", delay: "0.5s", duration: "7s" },
];

export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Grid Mesh Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-48 w-96 h-96 bg-gold/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/3 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[180px] pointer-events-none" />

      {/* Floating Math & Code 2D Symbols */}
      {FLOATING_SYMBOLS.map((symbol, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            top: symbol.top,
            left: symbol.left,
            right: symbol.right,
            animationDelay: symbol.delay,
            animationDuration: symbol.duration,
          }}
          className={`animate-float-slow font-mono text-gold font-bold ${symbol.size} opacity-20 hover:opacity-50 transition-opacity`}
        >
          {symbol.text}
        </div>
      ))}
    </div>
  );
}

