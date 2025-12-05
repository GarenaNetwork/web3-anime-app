import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import { zones, Zone, getConnectedZones } from "@/data/zones";

interface WorldMap2DProps {
  selectedZone: string | null;
  onSelectZone: (zoneId: string | null) => void;
  onNavigateToZone?: (zoneId: string) => void;
}

// 2D positions for the map layout (percentage-based)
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

// Simple BFS pathfinding
const findPath = (startId: string, endId: string): string[] => {
  if (startId === endId) return [startId];
  
  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);
  
  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];
    const currentZone = zones.find(z => z.id === current);
    
    if (!currentZone) continue;
    
    for (const neighborId of currentZone.connections) {
      if (neighborId === endId) {
        return [...path, neighborId];
      }
      
      if (!visited.has(neighborId)) {
        visited.add(neighborId);
        queue.push([...path, neighborId]);
      }
    }
  }
  
  return [];
};

const WorldMap2D = ({ selectedZone, onSelectZone, onNavigateToZone }: WorldMap2DProps) => {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [pathStart, setPathStart] = useState<string | null>(null);
  const [pathEnd, setPathEnd] = useState<string | null>(null);
  const [showPathMode, setShowPathMode] = useState(false);

  // Calculate path when both start and end are selected
  const currentPath = useMemo(() => {
    if (pathStart && pathEnd) {
      return findPath(pathStart, pathEnd);
    }
    return [];
  }, [pathStart, pathEnd]);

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

  // Check if a connection is part of the current path
  const isConnectionInPath = (fromId: string, toId: string): boolean => {
    if (currentPath.length < 2) return false;
    for (let i = 0; i < currentPath.length - 1; i++) {
      if (
        (currentPath[i] === fromId && currentPath[i + 1] === toId) ||
        (currentPath[i] === toId && currentPath[i + 1] === fromId)
      ) {
        return true;
      }
    }
    return false;
  };

  const handleZoneClick = (zoneId: string) => {
    if (showPathMode) {
      if (!pathStart) {
        setPathStart(zoneId);
      } else if (!pathEnd && zoneId !== pathStart) {
        setPathEnd(zoneId);
      } else {
        // Reset and start new path
        setPathStart(zoneId);
        setPathEnd(null);
      }
    } else {
      if (selectedZone === zoneId && onNavigateToZone) {
        onNavigateToZone(zoneId);
      } else {
        onSelectZone(zoneId);
      }
    }
  };

  const clearPath = () => {
    setPathStart(null);
    setPathEnd(null);
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-background via-background/95 to-muted/30 rounded-xl overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              opacity: 0.2,
            }}
            animate={{
              y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Map title */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <h2 className="text-lg font-bold text-primary/80 tracking-widest uppercase">
          Nova Village Territories
        </h2>
      </div>

      {/* Path mode toggle */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={() => {
            setShowPathMode(!showPathMode);
            if (showPathMode) clearPath();
          }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
            showPathMode 
              ? "bg-primary text-primary-foreground" 
              : "bg-card/80 text-foreground hover:bg-card"
          }`}
        >
          <Navigation className="w-4 h-4" />
          {showPathMode ? "Exit Path Mode" : "Find Path"}
        </button>
      </div>

      {/* Path mode instructions */}
      {showPathMode && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 right-4 z-10 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg p-3 max-w-xs"
        >
          <p className="text-xs text-muted-foreground mb-2">
            {!pathStart 
              ? "Click a zone to set START point" 
              : !pathEnd 
                ? "Click another zone to set END point"
                : `Path found: ${currentPath.length} zones`
            }
          </p>
          {pathStart && (
            <div className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>Start: {zones.find(z => z.id === pathStart)?.name.split(" ")[0]}</span>
            </div>
          )}
          {pathEnd && (
            <div className="flex items-center gap-2 text-xs mt-1">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span>End: {zones.find(z => z.id === pathEnd)?.name.split(" ")[0]}</span>
            </div>
          )}
          {(pathStart || pathEnd) && (
            <button
              onClick={clearPath}
              className="mt-2 text-xs text-primary hover:underline"
            >
              Clear path
            </button>
          )}
        </motion.div>
      )}

      {/* SVG for connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        
        {/* Regular connections */}
        {connections.map(({ from, to, key }) => {
          const fromPos = zonePositions[from.id];
          const toPos = zonePositions[to.id];
          const isInPath = isConnectionInPath(from.id, to.id);
          const isHighlighted = 
            !showPathMode && (
              selectedZone === from.id || 
              selectedZone === to.id ||
              hoveredZone === from.id ||
              hoveredZone === to.id
            );

          if (isInPath) return null; // Render path connections separately

          return (
            <motion.line
              key={key}
              x1={`${fromPos.x}%`}
              y1={`${fromPos.y}%`}
              x2={`${toPos.x}%`}
              y2={`${toPos.y}%`}
              stroke={isHighlighted ? "hsl(var(--primary))" : "url(#lineGradient)"}
              strokeWidth={isHighlighted ? 3 : 1.5}
              strokeDasharray={isHighlighted ? "0" : "8 4"}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: 1, 
                opacity: showPathMode && currentPath.length > 0 ? 0.15 : isHighlighted ? 1 : 0.4,
              }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          );
        })}

        {/* Animated path connections */}
        {currentPath.length > 1 && currentPath.map((zoneId, index) => {
          if (index === currentPath.length - 1) return null;
          
          const fromPos = zonePositions[zoneId];
          const toPos = zonePositions[currentPath[index + 1]];
          
          return (
            <g key={`path-${index}`}>
              {/* Path glow */}
              <motion.line
                x1={`${fromPos.x}%`}
                y1={`${fromPos.y}%`}
                x2={`${toPos.x}%`}
                y2={`${toPos.y}%`}
                stroke="#22c55e"
                strokeWidth={8}
                strokeOpacity={0.3}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: index * 0.3 }}
              />
              {/* Main path line */}
              <motion.line
                x1={`${fromPos.x}%`}
                y1={`${fromPos.y}%`}
                x2={`${toPos.x}%`}
                y2={`${toPos.y}%`}
                stroke="#22c55e"
                strokeWidth={4}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: index * 0.3 }}
              />
              {/* Animated dot along path */}
              <motion.circle
                r={6}
                fill="#22c55e"
                initial={{ 
                  cx: `${fromPos.x}%`, 
                  cy: `${fromPos.y}%`,
                  opacity: 0 
                }}
                animate={{ 
                  cx: [`${fromPos.x}%`, `${toPos.x}%`],
                  cy: [`${fromPos.y}%`, `${toPos.y}%`],
                  opacity: [1, 1, 0]
                }}
                transition={{ 
                  duration: 1,
                  delay: index * 0.3 + 0.5,
                  repeat: Infinity,
                  repeatDelay: (currentPath.length - 1) * 0.3
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* Zone nodes */}
      {zones.map((zone, index) => {
        const pos = zonePositions[zone.id];
        const isSelected = selectedZone === zone.id;
        const isHovered = hoveredZone === zone.id;
        const isConnected = selectedZone 
          ? zones.find(z => z.id === selectedZone)?.connections.includes(zone.id)
          : false;
        const isPathStart = pathStart === zone.id;
        const isPathEnd = pathEnd === zone.id;
        const isInPath = currentPath.includes(zone.id);

        return (
          <motion.div
            key={zone.id}
            className="absolute cursor-pointer"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1, type: "spring" }}
            onMouseEnter={() => setHoveredZone(zone.id)}
            onMouseLeave={() => setHoveredZone(null)}
            onClick={() => handleZoneClick(zone.id)}
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full blur-xl"
              style={{ 
                backgroundColor: isPathStart ? "#22c55e" : isPathEnd ? "#ef4444" : zone.color 
              }}
              animate={{
                scale: isSelected || isPathStart || isPathEnd ? [1.5, 2, 1.5] : isHovered ? 1.3 : 1,
                opacity: isSelected || isPathStart || isPathEnd ? [0.3, 0.5, 0.3] : isHovered ? 0.4 : 0.2,
              }}
              transition={{ duration: 2, repeat: isSelected || isPathStart || isPathEnd ? Infinity : 0 }}
            />

            {/* Zone image thumbnail */}
            <motion.div
              className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                isPathStart
                  ? "border-green-500 shadow-lg shadow-green-500/50"
                  : isPathEnd
                    ? "border-red-500 shadow-lg shadow-red-500/50"
                    : isInPath
                      ? "border-green-400 shadow-lg shadow-green-400/30"
                      : isSelected 
                        ? "border-primary shadow-lg shadow-primary/50" 
                        : isHovered 
                          ? "border-primary/70" 
                          : isConnected
                            ? "border-primary/40"
                            : "border-border/50"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={zone.image}
                alt={zone.name}
                className="w-full h-full object-cover"
              />
              <div 
                className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
              />
              
              {/* Path indicator */}
              {isPathStart && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  START
                </div>
              )}
              {isPathEnd && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  END
                </div>
              )}
              {isInPath && !isPathStart && !isPathEnd && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-green-400/80 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {currentPath.indexOf(zone.id) + 1}
                </div>
              )}
              
              {/* Zone indicator dot */}
              <div
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ backgroundColor: zone.color }}
              />
            </motion.div>

            {/* Zone label */}
            <motion.div
              className={`absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-center transition-all duration-300 ${
                isSelected || isHovered || isInPath ? "opacity-100" : "opacity-70"
              }`}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: isSelected || isHovered || isInPath ? 1 : 0.7 }}
            >
              <p className={`text-xs md:text-sm font-bold ${
                isPathStart ? "text-green-500" : isPathEnd ? "text-red-500" : isSelected ? "text-primary" : "text-foreground"
              }`}>
                {zone.name.split(" ").slice(0, 2).join(" ")}
              </p>
              {(isSelected || isHovered) && !showPathMode && (
                <motion.p
                  className="text-xs text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {zone.difficulty}
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Selected zone info panel */}
      {selectedZone && !showPathMode && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-4 bottom-4 max-w-xs bg-card/95 backdrop-blur-md border border-primary/20 rounded-xl p-4"
        >
          {(() => {
            const zone = zones.find(z => z.id === selectedZone);
            if (!zone) return null;
            const connected = getConnectedZones(zone.id);
            
            return (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: zone.color }}
                  />
                  <h3 className="font-bold text-primary">{zone.name}</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {zone.description}
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Connected to:</span>
                  {connected.slice(0, 2).map(c => (
                    <span 
                      key={c.id}
                      className="px-2 py-0.5 bg-muted rounded text-foreground"
                    >
                      {c.name.split(" ")[0]}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onNavigateToZone?.(zone.id)}
                  className="mt-3 w-full py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-sm font-semibold transition-colors"
                >
                  Explore Zone →
                </button>
              </>
            );
          })()}
        </motion.div>
      )}

      {/* Legend */}
      <div className="absolute right-4 bottom-4 bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg p-3">
        <p className="text-xs font-semibold text-muted-foreground mb-2">Difficulty</p>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Easy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span>Hard</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-500" />
            <span>Legendary</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorldMap2D;
