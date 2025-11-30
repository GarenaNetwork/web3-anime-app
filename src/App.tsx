import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Clans from "./pages/Clans";
import Gallery from "./pages/Gallery";
import CharacterDetail from "./pages/CharacterDetail";
import Mint from "./pages/Mint";
import Factions from "./pages/Factions";
import Lore from "./pages/Lore";
import Profile from "./pages/Profile";
import ZoneExplorer from "./pages/ZoneExplorer";
import ZoneDetail from "./pages/ZoneDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/clans" element={<Clans />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/character/:id" element={<CharacterDetail />} />
          <Route path="/mint" element={<Mint />} />
          <Route path="/factions" element={<Factions />} />
          <Route path="/lore" element={<Lore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/world-map" element={<ZoneExplorer />} />
          <Route path="/zones/:id" element={<ZoneDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
