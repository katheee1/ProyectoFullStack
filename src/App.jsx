import React, {useState} from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import Home from "./screens/Home";
import Products from "./screens/Products";
import Contact from "./screens/Contact";
import Toast from "./components/ui/Toast"

export default function App() {
  // Carrito sea global 
  const [cart, setCart] = useState([]);

  //estado para la notificacion 
  const [toast, setToast] = useState("");

  // Estado para la notificacion 
  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(""), 2000); // se oculta sola despues de 2s
  };

  // Funcion para agregar productos al carrito
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    showToast("Producto agregado al carrito 😀");
  };



  return (
    <BrowserRouter>
      <Routes>
        {/* El Layout es el padre de las rutas que llevan Navbar/Footer */}
        <Route element={<MainLayout cartCount={cart.length} />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />
        </Route>

        {/* Contacto queda fuera porque no quieres que lleve el Layout */}
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* El Toast fuera de Routes para que se superponga a todo */}
      {toast && <Toast message={toast} />}
    </BrowserRouter>
  );
}
// Browser -> Permite navegar sin recargar la pagina 
// Routes -> contiene todas las rutas
// MainLayout -> envuelve cada pantalla con los componentes hijos