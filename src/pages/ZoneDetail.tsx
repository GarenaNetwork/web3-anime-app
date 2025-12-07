import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Users, Skull, ChevronRight, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import MiniMap from "@/components/world-map/MiniMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getZoneById, getConnectedZones } from "@/data/zones";

const difficultyColors = {
  Easy: "bg-green-500/20 text-green-400 border-green-500/30",
  Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Hard: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Legendary: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

const ZoneDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const zone = id ? getZoneById(id) : null;
  const connectedZones = zone ? getConnectedZones(zone.id) : [];

  if (!zone) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-primary mb-4">Zone Not Found</h1>
          <p className="text-muted-foreground mb-8">
            The zone you're looking for doesn't exist.
          </p>
          <Button onClick={() => navigate("/world-map")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to World Map
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showLeaves={false}>
      {/* Mini Map Overlay */}
      <MiniMap currentZoneId={zone.id} />

      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={zone.image}
          alt={zone.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/world-map")}
            className="bg-background/80 backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            World Map
          </Button>
        </div>

        {/* Zone Title */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: zone.color }}
              />
              <Badge className={difficultyColors[zone.difficulty]}>
                {zone.difficulty}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2">
              {zone.name}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {zone.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Lore */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4">Ancient Lore</h2>
              <div className="bg-card/50 border border-primary/20 rounded-xl p-6">
                <p className="text-foreground/90 italic leading-relaxed">
                  "{zone.lore}"
                </p>
              </div>
            </motion.section>

            {/* Inhabitants */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Known Inhabitants
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {zone.inhabitants.map((inhabitant, index) => (
                  <motion.div
                    key={inhabitant}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-card/50 border border-primary/20 rounded-lg p-4 text-center hover:border-primary/50 transition-colors"
                  >
                    <Skull className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className="font-semibold">{inhabitant}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Zone Stats */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4">Zone Statistics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard label="Difficulty" value={zone.difficulty} />
                <StatCard label="Connections" value={connectedZones.length.toString()} />
                <StatCard label="Inhabitants" value={zone.inhabitants.length.toString()} />
                <StatCard label="Status" value="Active" />
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Connected Zones */}
            <div className="bg-card/50 border border-primary/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Connected Zones
              </h3>
              <div className="space-y-2">
                {connectedZones.map((connZone) => (
                  <Link
                    key={connZone.id}
                    to={`/zones/${connZone.id}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors group"
                  >
                    <span className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: connZone.color }}
                      />
                      <span className="text-sm font-medium">{connZone.name}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card/50 border border-primary/20 rounded-xl p-6">
              <h3 className="text-lg font-bold text-primary mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  className="w-full justify-start gap-2"
                  variant="outline"
                  onClick={() => navigate("/world-map")}
                >
                  <MapPin className="w-4 h-4" />
                  View on World Map
                </Button>
                <Button
                  className="w-full justify-start gap-2"
                  variant="outline"
                  onClick={() => navigate("/gallery")}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Zone NFTs
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-card/50 border border-primary/20 rounded-lg p-4 text-center">
    <p className="text-2xl font-bold text-primary">{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

export default ZoneDetail;
