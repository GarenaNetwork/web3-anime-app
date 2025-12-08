import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { WagmiProvider } from "./providers/WagmiProvider";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <WagmiProvider>
    <App />
  </WagmiProvider>
);
