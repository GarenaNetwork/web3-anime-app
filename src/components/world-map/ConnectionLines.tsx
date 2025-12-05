import { useMemo } from "react";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { zones, Zone } from "@/data/zones";

interface ConnectionLinesProps {
  selectedZone: string | null;
  hoveredZone: string | null;
}

const ConnectionLines = ({ selectedZone, hoveredZone }: ConnectionLinesProps) => {
  const connections = useMemo(() => {
    const lines: { start: Zone; end: Zone; key: string }[] = [];
    const processed = new Set<string>();

    zones.forEach((zone) => {
      zone.connections.forEach((connId) => {
        const connectionKey = [zone.id, connId].sort().join("-");
        if (!processed.has(connectionKey)) {
          const connectedZone = zones.find((z) => z.id === connId);
          if (connectedZone) {
            lines.push({
              start: zone,
              end: connectedZone,
              key: connectionKey,
            });
            processed.add(connectionKey);
          }
        }
      });
    });

    return lines;
  }, []);

  return (
    <group>
      {connections.map(({ start, end, key }) => {
        const isHighlighted =
          selectedZone === start.id ||
          selectedZone === end.id ||
          hoveredZone === start.id ||
          hoveredZone === end.id;

        const startColor = new THREE.Color(start.color);
        const endColor = new THREE.Color(end.color);

        return (
          <Line
            key={key}
            points={[start.position, end.position]}
            color={isHighlighted ? "#F39C12" : "#666666"}
            lineWidth={isHighlighted ? 3 : 1}
            transparent
            opacity={isHighlighted ? 0.8 : 0.3}
            dashed={!isHighlighted}
            dashSize={0.2}
            dashScale={2}
            vertexColors={[startColor, endColor]}
          />
        );
      })}
    </group>
  );
};

export default ConnectionLines;
