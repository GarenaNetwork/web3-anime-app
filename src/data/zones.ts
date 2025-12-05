// Zone data for the 3D world map and explorer

import zone01 from "@/assets/zones/zone-01-hidden-nova-gates.png";
import zone02 from "@/assets/zones/zone-02-autumn-academy.png";
import zone03 from "@/assets/zones/zone-03-crystal-markets.png";
import zone04 from "@/assets/zones/zone-04-misty-training-grounds.png";
import zone05 from "@/assets/zones/zone-05-kage-tower-plaza.png";
import zone06 from "@/assets/zones/zone-06-forbidden-labs.png";
import zone07 from "@/assets/zones/zone-07-mountain-peaks.png";
import zone08 from "@/assets/zones/zone-08-corrupted-grove.png";

export interface Zone {
  id: string;
  name: string;
  description: string;
  image: string;
  position: [number, number, number]; // 3D position for map
  color: string;
  connections: string[]; // IDs of connected zones
  difficulty: "Easy" | "Medium" | "Hard" | "Legendary";
  inhabitants: string[];
  lore: string;
}

export const zones: Zone[] = [
  {
    id: "hidden-nova-gates",
    name: "Hidden Nova Village Gates",
    description: "Grand torii arches covered in vines, leaf-strewn cobblestone roads, crystal stream entry, and mystical wind chimes.",
    image: zone01,
    position: [0, 0, 0],
    color: "#E67E22",
    connections: ["autumn-academy", "crystal-markets"],
    difficulty: "Easy",
    inhabitants: ["Gate Guardians", "Village Elders", "Traveling Merchants"],
    lore: "The ancient gates have stood for millennia, welcoming those with pure chakra while repelling malevolent forces with their enchanted wind chimes."
  },
  {
    id: "autumn-academy",
    name: "Autumn Ninja Academy",
    description: "Wooden pagodas with red maple roofs, training dojos amid falling leaves, and a reflective pond for meditation.",
    image: zone02,
    position: [-3, 0.5, -2],
    color: "#C0392B",
    connections: ["hidden-nova-gates", "misty-training-grounds", "kage-tower-plaza"],
    difficulty: "Easy",
    inhabitants: ["Sensei Masters", "Young Genin", "Academy Spirits"],
    lore: "Where every legendary ninja began their journey. The eternal autumn leaves here are said to absorb the wisdom of all who train beneath them."
  },
  {
    id: "crystal-markets",
    name: "Crystal River Markets",
    description: "Bustling stalls by sparkling blue river, wind-blown lanterns, autumn fruit vendors, and holographic ninja ads.",
    image: zone03,
    position: [3, 0, -1],
    color: "#3498DB",
    connections: ["hidden-nova-gates", "forbidden-labs"],
    difficulty: "Easy",
    inhabitants: ["Merchant Guild", "River Spirits", "Information Brokers"],
    lore: "The crystal river's waters reveal truth - merchants here cannot lie, making it the most trusted trading post in all the ninja world."
  },
  {
    id: "misty-training-grounds",
    name: "Misty Forest Training Grounds",
    description: "Dense orange foliage, wind gusts revealing hidden kunai targets, and crystal waterfalls cascading through mist.",
    image: zone04,
    position: [-5, 1, -4],
    color: "#F39C12",
    connections: ["autumn-academy", "mountain-peaks"],
    difficulty: "Medium",
    inhabitants: ["Shadow Clones", "Forest Guardians", "Training Golems"],
    lore: "The mist here is alive, constantly shifting to create new challenges. Those who master these grounds can fight blindfolded."
  },
  {
    id: "kage-tower-plaza",
    name: "Kage Tower Plaza",
    description: "Tall spire with chakra orbs, swirling leaf vortexes, and reflective marble floors showing the village below.",
    image: zone05,
    position: [0, 2, -3],
    color: "#9B59B6",
    connections: ["autumn-academy", "forbidden-labs", "mountain-peaks"],
    difficulty: "Hard",
    inhabitants: ["Kage Council", "Elite ANBU", "Chakra Scribes"],
    lore: "The tower floats above the village, its marble floors reflecting not just images but possible futures for those with the sight to see."
  },
  {
    id: "forbidden-labs",
    name: "Forbidden Chakra Labs",
    description: "Tech ruins overgrown with fall ivy, glowing crystal pools, windy corridors with digital leaf patterns.",
    image: zone06,
    position: [4, 1.5, -4],
    color: "#1ABC9C",
    connections: ["crystal-markets", "kage-tower-plaza", "corrupted-grove"],
    difficulty: "Hard",
    inhabitants: ["Rogue Scientists", "Experiment Subjects", "Data Ghosts"],
    lore: "Ancient technology merged with forbidden jutsu. The experiments here pushed the boundaries of what chakra could achieve - at terrible cost."
  },
  {
    id: "mountain-peaks",
    name: "Mountain Leaf Peaks",
    description: "Snow-dusted autumn cliffs, wind-swept plateaus, crystal hot springs, and panoramic village views.",
    image: zone07,
    position: [-2, 3, -6],
    color: "#ECF0F1",
    connections: ["misty-training-grounds", "kage-tower-plaza", "corrupted-grove"],
    difficulty: "Hard",
    inhabitants: ["Mountain Sages", "Wind Dragons", "Frost Monks"],
    lore: "Where autumn meets winter eternally. The hot springs here can heal any wound, but the journey to reach them tests even the strongest."
  },
  {
    id: "corrupted-grove",
    name: "Corrupted God Tree Grove",
    description: "Dark twisted trees shedding bloody-red leaves, eerie winds, and reflective black crystal pools with Otsutsuki runes.",
    image: zone08,
    position: [2, 2.5, -7],
    color: "#8E44AD",
    connections: ["forbidden-labs", "mountain-peaks"],
    difficulty: "Legendary",
    inhabitants: ["Corrupted Spirits", "Otsutsuki Remnants", "Void Watchers"],
    lore: "The God Tree's corruption spreads here. The Otsutsuki left their mark, and their power still pulses in the crystallized darkness."
  }
];

export const getZoneById = (id: string): Zone | undefined => {
  return zones.find(zone => zone.id === id);
};

export const getConnectedZones = (zoneId: string): Zone[] => {
  const zone = getZoneById(zoneId);
  if (!zone) return [];
  return zones.filter(z => zone.connections.includes(z.id));
};
