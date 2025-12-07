import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Wallet, Settings, LogOut, Sparkles } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";

// Sample user data
const userNFTs = [
  { id: 1, name: "Kira Ashblaze", clan: "Crimson-Eye", rarity: "Legendary" },
  { id: 4, name: "Kage Shadowstep", clan: "Shade-Weaver", rarity: "Legendary" },
  { id: 6, name: "Momiji Leafheart", clan: "Leafborne", rarity: "Legendary" },
];

const willLeaves = [
  { id: 1, name: "Memory Fragment", type: "Common", count: 12 },
  { id: 2, name: "Chakra Echo", type: "Rare", count: 5 },
  { id: 3, name: "Soul Ember", type: "Epic", count: 2 },
];

const clanColors: Record<string, string> = {
  "Crimson-Eye": "hsl(0, 75%, 50%)",
  "Shade-Weaver": "hsl(280, 60%, 50%)",
  "Leafborne": "hsl(38, 80%, 50%)",
};

const Profile = () => {
  const { isConnected, formattedAddress, connect, disconnect } = useWallet();

  return (
    <Layout>
      <section className="py-12">
        <div className="container mx-auto px-4">
          {!isConnected ? (
            /* Not Connected State */
            <div className="max-w-lg mx-auto text-center py-24">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-card border-2 border-secondary/30 flex items-center justify-center">
                <Wallet className="w-10 h-10 text-secondary" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground mb-4">
                Connect Your Wallet
              </h1>
              <p className="font-body text-muted-foreground mb-8">
                Link your wallet to view your shinobi collection, Will Leaf artifacts, 
                and clan allegiance.
              </p>
              <Button variant="hero" size="xl" onClick={() => connect(0)}>
                <Wallet className="w-5 h-5 mr-2" />
                Connect Wallet
              </Button>
            </div>
          ) : (
            /* Connected State - Profile View */
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                <div className="flex items-center gap-6">
                  {/* Avatar */}
                  <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 border-2 border-secondary/50 flex items-center justify-center">
                    <span className="font-display text-3xl font-bold text-secondary">忍</span>
                  </div>
                  <div>
                    <h1 className="font-display text-2xl font-bold text-foreground mb-1">
                      {formattedAddress}
                    </h1>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs bg-primary/20 text-primary font-display">
                        Crimson-Eye Clan
                      </span>
                      <span className="font-body text-sm text-muted-foreground">
                        Joined Nov 2024
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="parchment" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => disconnect()}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Disconnect
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                  { label: "Ninjas Owned", value: "3" },
                  { label: "Will Leaves", value: "19" },
                  { label: "Battles Won", value: "42" },
                  { label: "Clan Rank", value: "#127" },
                ].map((stat) => (
                  <div key={stat.label} className="p-6 rounded-xl bg-card/60 border border-border/30 text-center">
                    <div className="font-display text-3xl font-bold text-secondary mb-1">
                      {stat.value}
                    </div>
                    <div className="font-body text-xs text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* NFT Collection */}
              <div className="mb-12">
                <h2 className="font-display text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-secondary" />
                  Your Shinobi Collection
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {userNFTs.map((nft) => (
                    <div
                      key={nft.id}
                      className="p-4 rounded-xl bg-card/60 border border-border/30 hover:border-border/50 transition-colors"
                    >
                      <div
                        className="aspect-square rounded-lg mb-4 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${clanColors[nft.clan]}30, ${clanColors[nft.clan]}10)`,
                        }}
                      >
                        <span
                          className="font-display text-6xl font-bold opacity-30"
                          style={{ color: clanColors[nft.clan] }}
                        >
                          {nft.name.charAt(0)}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {nft.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${clanColors[nft.clan]}20`,
                            color: clanColors[nft.clan],
                          }}
                        >
                          {nft.clan}
                        </span>
                        <span className="text-xs text-secondary">{nft.rarity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Will Leaf Inventory */}
              <div>
                <h2 className="font-display text-xl font-bold text-foreground mb-6">
                  Will Leaf Relics
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {willLeaves.map((leaf) => (
                    <div
                      key={leaf.id}
                      className="p-4 rounded-xl bg-card/40 border border-border/30 flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                        <span className="text-2xl">🍂</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-display text-sm font-semibold text-foreground">
                          {leaf.name}
                        </div>
                        <div className="font-body text-xs text-muted-foreground">{leaf.type}</div>
                      </div>
                      <div className="font-display text-xl font-bold text-secondary">
                        x{leaf.count}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Profile;
