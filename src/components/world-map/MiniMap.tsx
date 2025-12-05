import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { zones, Zone } from "@/data/zones";

interface MiniMapProps {
  currentZoneId: string;
}

const zonePositions: Record<string, { x: number; y: number }> = {
  "hidden-nova-gates": { x: 50, y: 75 },
  "autumn-academy": { x: 25, y: 60 },
  "crystal-markets": { x: 75, y: 65 },
  "misty-training-grounds": { x: 15, y: 40 },
  "kage-tower-plaza": { x: 50, y: 45 },
  "forbidden-labs": { x: 80, y: 40 },
  "mountain-peaks": { x: 30, y: 20 },
  "corrupted-grove": { x: 70, y: 15 },
};

const MiniMap = ({ currentZoneId }: MiniMapProps) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const currentZone = zones.find(z => z.id === currentZoneId);
  const connectedZones = currentZone 
    ? zones.filter(z => currentZone.connections.includes(z.id))
    : [];

  // Generate connection lines
  const connections: { from: Zone; to: Zone; key: string }[] = [];
  const processed = new Set<string>();
  
  zones.forEach((zone) => {
    zone.connections.forEach((connId) => {
      const key = [zone.id, connId].sort().join("-");
      if (!processed.has(key)) {
        const connectedZone = zones.find((z) => z.id === connId);
        if (connectedZone) {
          connections.push({ from: zone, to: connectedZone, key });
          processed.add(key);
        }
      }
    });
  });

  if (!isVisible) {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-4 right-4 z-50 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg p-3 hover:bg-card transition-colors"
        onClick={() => setIsVisible(true)}
      >
        <Maximize2 className="w-5 h-5 text-primary" />
      </motion.button>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 20, y: 20 }}
        animate={{ 
          opacity: 1, 
          scale: 1, 
          x: 0, 
          y: 0,
          width: isExpanded ? 320 : 200,
          height: isExpanded ? 240 : 150,
        }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ type: "spring", damping: 20 }}
        className="fixed bottom-4 right-4 z-50 bg-card/95 backdrop-blur-md border border-primary/30 rounded-xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-2 py-1 bg-primary/10 border-b border-primary/20">
          <span className="text-xs font-semibold text-primary">Mini Map</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:bg-primary/20 rounded transition-colors"
            >
              {isExpanded ? (
                <Minimize2 className="w-3 h-3 text-muted-foreground" />
              ) : (
                <Maximize2 className="w-3 h-3 text-muted-foreground" />
              )}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-primary/20 rounded transition-colors"
            >
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Map Content */}
        <div className="relative w-full h-full">
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {connections.map(({ from, to, key }) => {
              const fromPos = zonePositions[from.id];
              const toPos = zonePositions[to.id];
              const isConnectedToCurrent = 
                from.id === currentZoneId || to.id === currentZoneId;

              return (
                <line
                  key={key}
                  x1={`${fromPos.x}%`}
                  y1={`${fromPos.y}%`}
                  x2={`${toPos.x}%`}
                  y2={`${toPos.y}%`}
                  stroke={isConnectedToCurrent ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"}
                  strokeWidth={isConnectedToCurrent ? 2 : 1}
                  strokeOpacity={isConnectedToCurrent ? 0.8 : 0.3}
                />
              );
            })}
          </svg>

          {/* Zone nodes */}
          {zones.map((zone) => {
            const pos = zonePositions[zone.id];
            const isCurrent = zone.id === currentZoneId;
            const isConnected = connectedZones.some(z => z.id === zone.id);

            return (
              <motion.button
                key={zone.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                onClick={() => navigate(`/zones/${zone.id}`)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {/* Pulse effect for current zone */}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary"
                    animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ width: isExpanded ? 16 : 10, height: isExpanded ? 16 : 10 }}
                  />
                )}
                
                <div
                  className={`rounded-full border-2 transition-all ${
                    isCurrent 
                      ? "border-primary bg-primary shadow-lg shadow-primary/50" 
                      : isConnected
                        ? "border-primary/50 bg-primary/30"
                        : "border-muted-foreground/30 bg-muted/50"
                  }`}
                  style={{ 
                    width: isExpanded ? (isCurrent ? 16 : 10) : (isCurrent ? 10 : 6), 
                    height: isExpanded ? (isCurrent ? 16 : 10) : (isCurrent ? 10 : 6),
                    backgroundColor: isCurrent ? zone.color : undefined,
                  }}
                />

                {/* Label on expanded */}
                {isExpanded && (isCurrent || isConnected) && (
                  <span className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[8px] whitespace-nowrap ${
                    isCurrent ? "text-primary font-bold" : "text-muted-foreground"
                  }`}>
                    {zone.name.split(" ")[0]}
                  </span>
                )}
              </motion.button>
            );
          })}

          {/* "You are here" indicator */}
          {currentZone && (
            <div 
              className="absolute text-[8px] text-primary font-bold whitespace-nowrap pointer-events-none"
              style={{ 
                left: `${zonePositions[currentZoneId].x}%`, 
                top: `${zonePositions[currentZoneId].y - (isExpanded ? 15 : 12)}%`,
                transform: "translateX(-50%)"
              }}
            >
              📍 You
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MiniMap;
