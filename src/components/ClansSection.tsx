import { Eye, Circle, LifeBuoy, Moon, Cpu, Leaf } from "lucide-react";
import ClanCard from "./ClanCard";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const clans = [
  {
    name: "Crimson-Eye Clan",
    description: "Masters of fire and memory illusions who manipulate emotional chakra through ancient ocular techniques.",
    icon: <Eye className="w-8 h-8" />,
    color: "hsl(0, 75%, 50%)",
    glowColor: "hsl(0, 80%, 55%)",
    specialty: "Fire & Illusions",
  },
  {
    name: "Spiral-Seal Clan",
    description: "Keepers of seal arts and vitality control, maintaining balance between chaos and harmony.",
    icon: <Circle className="w-8 h-8" />,
    color: "hsl(200, 70%, 50%)",
    glowColor: "hsl(200, 80%, 60%)",
    specialty: "Sealing Arts",
  },
  {
    name: "White-Iris Clan",
    description: "Gentle Fist masters who channel pure chakra flow through precise meridian control.",
    icon: <LifeBuoy className="w-8 h-8" />,
    color: "hsl(0, 0%, 85%)",
    glowColor: "hsl(0, 0%, 95%)",
    specialty: "Pure Chakra",
  },
  {
    name: "Shade-Weaver Clan",
    description: "Specialists in memory shadows and deception, bending darkness to their will.",
    icon: <Moon className="w-8 h-8" />,
    color: "hsl(280, 60%, 50%)",
    glowColor: "hsl(280, 70%, 60%)",
    specialty: "Shadow Arts",
  },
  {
    name: "Tech-Ninja Clan",
    description: "Pioneers who anchor cutting-edge technology to elemental chakra synchronization.",
    icon: <Cpu className="w-8 h-8" />,
    color: "hsl(180, 60%, 45%)",
    glowColor: "hsl(180, 70%, 55%)",
    specialty: "Chakra Tech",
  },
  {
    name: "Leafborne Clan",
    description: "Autumn-born healers using regenerative leaf alchemy to mend wounds and restore spirits.",
    icon: <Leaf className="w-8 h-8" />,
    color: "hsl(38, 80%, 50%)",
    glowColor: "hsl(42, 90%, 60%)",
    specialty: "Leaf Alchemy",
  },
];

const ClansSection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-twilight-deep/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block font-display text-sm tracking-[0.3em] text-secondary uppercase mb-4">
            Ancient Bloodlines
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Six <span className="text-gradient-autumn">Great Clans</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Each clan guards a seasonal legacy, their chakra intertwined with the eternal cycles of nature.
          </p>
        </div>

        {/* Clans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {clans.map((clan) => (
            <ClanCard key={clan.name} {...clan} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/clans">
            <Button variant="parchment" size="lg">
              Explore All Bloodlines
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClansSection;
