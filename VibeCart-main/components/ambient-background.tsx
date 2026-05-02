export function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-[oklch(0.06_0.015_280)]" />
      
      {/* Forest ambient glow - bottom left */}
      <div 
        className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, oklch(0.25 0.08 150) 0%, transparent 70%)",
        }}
      />
      
      {/* Forest ambient glow - bottom right */}
      <div 
        className="absolute -bottom-1/3 right-0 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, oklch(0.2 0.06 160) 0%, transparent 70%)",
        }}
      />
      
      {/* Purple accent glow - top */}
      <div 
        className="absolute -top-1/4 left-1/3 w-[600px] h-[600px] rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, oklch(0.4 0.2 295) 0%, transparent 70%)",
        }}
      />
      
      {/* Subtle vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, oklch(0.04 0.01 280) 100%)",
        }}
      />
      
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
