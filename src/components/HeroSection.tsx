import { Button } from "@/components/ui/button";
import { Wallet, Play } from "lucide-react";
import heroImage from "@/assets/hero-village.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Hidden Nexus Village"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Chakra Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-crimson/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber/15 rounded-full blur-[100px] animate-pulse animation-delay-200" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Season Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-gold/30 bg-background/30 backdrop-blur-sm animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
            <span className="font-body text-sm text-gold tracking-wide">
              Season of Falling Leaves — Echoes of the Turning Will
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up animation-delay-200">
            <span className="text-gradient-autumn">SHINOBI</span>
            <br />
            <span className="text-foreground">NEXUS</span>
          </h1>

          {/* Tagline */}
          <p className="font-display text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in-up animation-delay-400">
            "A New Shinobi Era Begins With the Falling Leaves"
          </p>

          {/* Description */}
          <p className="font-body text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-600">
            Enter an anime metaverse where chakra memories drift like autumn leaves. 
            Collect legendary ninjas, join ancient clans, and shape the destiny of the shinobi world.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-600">
            <Button variant="hero" size="xl" className="min-w-[200px]">
              <Wallet className="w-5 h-5 mr-2" />
              Connect Wallet
            </Button>
            <Button variant="outline" size="xl" className="min-w-[200px]">
              <Play className="w-5 h-5 mr-2" />
              Enter the World
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto animate-fade-in-up animation-delay-600">
            {[
              { value: "100+", label: "Unique Ninjas" },
              { value: "6", label: "Ancient Clans" },
              { value: "∞", label: "Possibilities" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-secondary mb-1">
                  {stat.value}
                </div>
                <div className="font-body text-xs text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-gold/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-gold animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
