
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout({ cartCount }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar cartCount={cartCount}/>

      <main className="flex-1 w-full px-6 py-10">
        <Outlet /> {/* instancia del componente (lo que React realmente puede renderizar en pantalla). */}
      </main>

      <Footer />
    </div>
  );
}