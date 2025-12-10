import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
  duration: number;
  color: string;
}

interface ChakraParticlesProps {
  color?: string;
  count?: number;
  className?: string;
}

const ChakraParticles = ({ 
  color = "hsl(0 80% 55%)", 
  count = 12,
  className = ""
}: ChakraParticlesProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      opacity: Math.random() * 0.5 + 0.3,
      delay: Math.random() * 4,
      duration: Math.random() * 4 + 4,
      color,
    }));
    setParticles(newParticles);
  }, [count, color]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full particle-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            filter: "blur(1px)",
          }}
        />
      ))}
      {/* Larger ambient orbs */}
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={`orb-${i}`}
          className="absolute rounded-full shimmer"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 15}%`,
            width: `${20 + i * 10}px`,
            height: `${20 + i * 10}px`,
            background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            opacity: 0.2,
            animationDelay: `${i * 1.5}s`,
            filter: "blur(4px)",
          }}
        />
      ))}
    </div>
  );
};

export default ChakraParticles;