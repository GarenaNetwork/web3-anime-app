import { ReactNode } from "react";
import ClanEyeIcon from "./ClanEyeIcon";
import ChakraParticles from "./ChakraParticles";

interface ClanCardProps {
  name: string;
  description: string;
  icon: ReactNode;
  color: string;
  glowColor: string;
  specialty: string;
  eyeType?: "crimson" | "spiral" | "white-iris" | "shade" | "tech" | "leafborne" | "frost";
  kanji?: string;
}

const ClanCard = ({ 
  name, 
  description, 
  icon, 
  color, 
  glowColor, 
  specialty, 
  eyeType,
  kanji 
}: ClanCardProps) => {
  return (
    <div
      className="group relative p-6 rounded-xl border-2 bg-card/60 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:bg-card/80 cursor-pointer cel-shade-soft"
      style={{
        borderColor: `${color}30`,
        boxShadow: `inset 0 1px 0 ${glowColor}20, 0 4px 20px hsl(var(--background) / 0.5)`,
      }}
    >
      {/* Chakra Particles */}
      <ChakraParticles color={color} count={8} className="opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Cinematic gradient overlay on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 30% 30%, ${glowColor}15 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, ${color}10 0%, transparent 40%)
          `,
        }}
      />

      {/* Rim light effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, transparent 40%, ${glowColor}20 50%, transparent 60%)`,
        }}
      />

      {/* Floating Kanji Background */}
      {kanji && (
        <div 
          className="absolute top-2 right-2 opacity-10 group-hover:opacity-25 transition-opacity duration-500 font-display text-5xl font-bold"
          style={{ color }}
        >
          {kanji}
        </div>
      )}

      {/* Drifting leaf decoration */}
      <div className="absolute -top-4 -right-4 opacity-20 group-hover:opacity-40 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2">
        <svg width="80" height="80" viewBox="0 0 24 24" fill={color} className="float-gentle">
          <path d="M12 2C8 6 4 10 4 14c0 3 2 6 5 7 1-2 2-4 3-7 1 3 2 5 3 7 3-1 5-4 5-7 0-4-4-8-8-12z" />
        </svg>
      </div>

      {/* Icon with Eye design */}
      <div className="relative mb-4">
        {eyeType ? (
          <div className="relative">
            <ClanEyeIcon clan={eyeType} size="lg" />
            {/* Fallback icon overlay for recognition */}
            <div 
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg flex items-center justify-center bg-card/90 border"
              style={{ 
                borderColor: `${color}40`,
                color 
              }}
            >
              <div className="w-5 h-5">{icon}</div>
            </div>
          </div>
        ) : (
          <div
            className="w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 cel-shade-soft"
            style={{
              background: `linear-gradient(135deg, ${color}30, ${color}10)`,
              border: `2px solid ${color}40`,
            }}
          >
            <div style={{ color }}>{icon}</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-autumn transition-all duration-300 ink-outline">
          {name}
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {description}
        </p>
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase"
          style={{
            background: `linear-gradient(135deg, ${color}20, ${color}10)`,
            color: color,
            border: `1px solid ${color}40`,
            boxShadow: `0 0 10px ${color}20`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full shimmer" style={{ backgroundColor: color }} />
          {specialty}
        </div>
      </div>

      {/* Bottom chakra line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color} 20%, ${glowColor} 50%, ${color} 80%, transparent 100%)`,
        }}
      />

      {/* Corner accents */}
      <div
        className="absolute top-0 left-0 w-8 h-8 opacity-30 group-hover:opacity-60 transition-opacity"
        style={{
          borderTop: `2px solid ${color}`,
          borderLeft: `2px solid ${color}`,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-8 h-8 opacity-30 group-hover:opacity-60 transition-opacity"
        style={{
          borderBottom: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
        }}
      />
    </div>
  );
};

export default ClanCard;