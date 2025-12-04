import { useEffect, useState } from "react";

interface Leaf {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  type: "red" | "gold" | "orange";
}

const FallingLeaves = ({ count = 30 }: { count?: number }) => {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const newLeaves: Leaf[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 15 + Math.random() * 10,
      size: 15 + Math.random() * 20,
      rotation: Math.random() * 360,
      type: ["red", "gold", "orange"][Math.floor(Math.random() * 3)] as "red" | "gold" | "orange",
    }));
    setLeaves(newLeaves);
  }, [count]);

  const getLeafColor = (type: string) => {
    switch (type) {
      case "red":
        return "hsl(5, 70%, 50%)";
      case "gold":
        return "hsl(45, 90%, 55%)";
      case "orange":
        return "hsl(30, 85%, 50%)";
      default:
        return "hsl(0, 75%, 45%)";
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute leaf-drift"
          style={{
            left: `${leaf.left}%`,
            top: "-50px",
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${leaf.duration}s`,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill={getLeafColor(leaf.type)}
            style={{
              transform: `rotate(${leaf.rotation}deg)`,
              filter: `drop-shadow(0 0 3px ${getLeafColor(leaf.type)})`,
            }}
          >
            <path d="M12 2C8 6 4 10 4 14c0 3 2 6 5 7 1-2 2-4 3-7 1 3 2 5 3 7 3-1 5-4 5-7 0-4-4-8-8-12z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FallingLeaves;
