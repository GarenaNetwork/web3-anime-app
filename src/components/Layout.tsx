import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FallingLeaves from "./FallingLeaves";

interface LayoutProps {
  children: ReactNode;
  showLeaves?: boolean;
}

const Layout = ({ children, showLeaves = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {showLeaves && <FallingLeaves count={25} />}
      <Navbar />
      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
