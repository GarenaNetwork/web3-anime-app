interface ClanEyeIconProps {
  clan: "crimson" | "spiral" | "white-iris" | "shade" | "tech" | "leafborne" | "frost";
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "w-8 h-8",
  md: "w-12 h-12",
  lg: "w-16 h-16",
  xl: "w-24 h-24",
};

const eyeStyles = {
  crimson: {
    base: "eye-crimson",
    glow: "hsl(10 90% 60%)",
    animation: "animate-eye-shimmer",
    highlights: ["hsl(0 0% 100%)", "hsl(0 80% 70%)", "hsl(0 70% 50% / 0.5)"],
  },
  spiral: {
    base: "eye-spiral",
    glow: "hsl(50 95% 65%)",
    animation: "animate-spiral-rotate",
    highlights: ["hsl(0 0% 100%)", "hsl(45 90% 75%)", "hsl(40 80% 50% / 0.5)"],
  },
  "white-iris": {
    base: "eye-white-iris",
    glow: "hsl(200 30% 95%)",
    animation: "animate-eye-shimmer",
    highlights: ["hsl(0 0% 100%)", "hsl(200 40% 90%)", "hsl(180 20% 85% / 0.5)"],
  },
  shade: {
    base: "eye-shade",
    glow: "hsl(290 70% 55%)",
    animation: "animate-eye-shimmer",
    highlights: ["hsl(0 0% 100%)", "hsl(280 60% 70%)", "hsl(270 50% 40% / 0.5)"],
  },
  tech: {
    base: "eye-tech",
    glow: "hsl(210 95% 65%)",
    animation: "animate-tech-pulse",
    highlights: ["hsl(0 0% 100%)", "hsl(200 90% 70%)", "hsl(190 80% 55% / 0.5)"],
  },
  leafborne: {
    base: "eye-leafborne",
    glow: "hsl(45 90% 60%)",
    animation: "animate-eye-shimmer",
    highlights: ["hsl(0 0% 100%)", "hsl(40 85% 65%)", "hsl(120 40% 50% / 0.3)"],
  },
  frost: {
    base: "eye-frost",
    glow: "hsl(260 40% 80%)",
    animation: "animate-eye-shimmer",
    highlights: ["hsl(0 0% 100%)", "hsl(270 30% 85%)", "hsl(280 20% 75% / 0.5)"],
  },
};

const ClanEyeIcon = ({ 
  clan, 
  size = "md", 
  animated = true,
  className = "" 
}: ClanEyeIconProps) => {
  const style = eyeStyles[clan];

  return (
    <div className={`relative ${sizeMap[size]} ${className}`}>
      {/* Outer aura glow */}
      <div
        className="absolute inset-0 rounded-full chakra-aura animate-chakra-breath"
        style={{
          "--aura-color": style.glow,
          filter: "blur(8px)",
        } as React.CSSProperties}
      />
      
      {/* Main eye */}
      <div
        className={`absolute inset-0 rounded-full ${style.base} ${animated ? style.animation : ""}`}
        style={{
          boxShadow: `0 0 20px ${style.glow}`,
        }}
      >
        {/* Pupil */}
        <div
          className="absolute rounded-full bg-ink"
          style={{
            width: "30%",
            height: "30%",
            top: "35%",
            left: "35%",
          }}
        />
        
        {/* Primary highlight - top left */}
        <div
          className="absolute rounded-full"
          style={{
            width: "25%",
            height: "25%",
            top: "15%",
            left: "20%",
            background: style.highlights[0],
            opacity: 0.9,
          }}
        />
        
        {/* Secondary highlight - inverted */}
        <div
          className="absolute rounded-full"
          style={{
            width: "12%",
            height: "12%",
            bottom: "25%",
            right: "20%",
            background: style.highlights[1],
            opacity: 0.6,
          }}
        />
        
        {/* Tertiary chakra glimmer */}
        <div
          className="absolute rounded-full shimmer"
          style={{
            width: "8%",
            height: "8%",
            top: "30%",
            right: "25%",
            background: style.highlights[2],
            opacity: 0.8,
          }}
        />
      </div>
      
      {/* 2px rim highlight contour */}
      <div
        className="absolute inset-0 rounded-full rim-glow"
        style={{
          border: `2px solid ${style.glow}`,
          opacity: 0.5,
        }}
      />
    </div>
  );
};

export default ClanEyeIcon;