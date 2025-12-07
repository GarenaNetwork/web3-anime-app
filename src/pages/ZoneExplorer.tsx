import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Map, Grid3X3, ArrowLeft, Compass, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import WorldMap3D from "@/components/world-map/WorldMap3D";
import WorldMap2D from "@/components/world-map/WorldMap2D";
import ZonePreviewCard from "@/components/world-map/ZonePreviewCard";
import { Button } from "@/components/ui/button";
import { zones, getZoneById } from "@/data/zones";

const ZoneExplorer = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedZone, setSelectedZone] = useState<string | null>(
    searchParams.get("zone")
  );
  const [viewMode, setViewMode] = useState<"3d" | "2d" | "grid">("2d");

  useEffect(() => {
    if (selectedZone) {
      setSearchParams({ zone: selectedZone });
    } else {
      setSearchParams({});
    }
  }, [selectedZone, setSearchParams]);

  const handleNavigateToZone = (zoneId: string) => {
    navigate(`/zones/${zoneId}`);
  };

  const selectedZoneData = selectedZone ? getZoneById(selectedZone) : null;

  return (
    <Layout showLeaves={false}>
      <div className="min-h-screen pt-4">
        {/* Header */}
        <div className="container mx-auto px-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-yellow-500 to-primary bg-clip-text text-transparent">
                  World Map Explorer
                </h1>
                <p className="text-muted-foreground text-sm">
                  Navigate the interconnected zones of Nova Village
                </p>
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-muted/30 rounded-lg p-1">
              <Button
                variant={viewMode === "2d" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("2d")}
                className="gap-2"
              >
                <MapPin className="w-4 h-4" />
                <span className="hidden sm:inline">2D Map</span>
              </Button>
              <Button
                variant={viewMode === "3d" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("3d")}
                className="gap-2"
              >
                <Compass className="w-4 h-4" />
                <span className="hidden sm:inline">3D Map</span>
              </Button>
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="gap-2"
              >
                <Grid3X3 className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 pb-8">
          {viewMode === "2d" ? (
            <div className="relative h-[70vh] rounded-xl overflow-hidden border border-primary/20">
              <WorldMap2D
                selectedZone={selectedZone}
                onSelectZone={setSelectedZone}
                onNavigateToZone={handleNavigateToZone}
              />
            </div>
          ) : viewMode === "3d" ? (
            <div className="relative h-[70vh] rounded-xl overflow-hidden border border-primary/20">
              <WorldMap3D
                selectedZone={selectedZone}
                onSelectZone={setSelectedZone}
                onNavigateToZone={handleNavigateToZone}
              />
              
              {/* Zone Preview Card */}
              <ZonePreviewCard
                zone={selectedZoneData}
                onNavigate={(zoneId) => {
                  if (zoneId === selectedZone) {
                    handleNavigateToZone(zoneId);
                  } else {
                    setSelectedZone(zoneId);
                  }
                }}
                onClose={() => setSelectedZone(null)}
              />

              {/* Instructions */}
              {!selectedZone && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-primary/20 rounded-lg p-4 max-w-xs"
                >
                  <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                    <Map className="w-5 h-5" />
                    <span>How to Navigate</span>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Click on a zone node to select it</li>
                    <li>• Click again to explore the zone</li>
                    <li>• Drag to rotate the view</li>
                    <li>• Scroll to zoom in/out</li>
                  </ul>
                </motion.div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {zones.map((zone, index) => (
                <motion.div
                  key={zone.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleNavigateToZone(zone.id)}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={zone.image}
                        alt={zone.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div
                        className="w-3 h-3 rounded-full mb-2"
                        style={{ backgroundColor: zone.color }}
                      />
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {zone.name}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {zone.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ZoneExplorer;
