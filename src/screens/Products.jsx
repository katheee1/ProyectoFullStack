
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
export default function Products({onAddToCart}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }, []);

  return (
    <div className="pt-32 px-6">
      <h1 className="text-3xl font-bold mb-6">Productos</h1>
      
      {/* GRID RESPONSIVE */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        {products.map(product => (
          <ProductCard
            key={product.id}
            title={product.title}
            image={product.image}
            price={product.price}

            // Le pasamos la funcion al producto
            onAdd={() => onAddToCart(product)}
          />
        ))}
      </div>
    </div>
  );
}

/* 
  - map recorre el arreglo de productos
  - cada producto se pinta dentro de una tarjeta
  - grid-cols-1 / sm / md Crean un diseño responsive
  - line-clamp-2 corta textos muy largos -> Ver mas Leer mas 
  - gap agrega espacios a sus hijos
  - object-contain mantiene la proporcion de las imagenes
*/

/*
  - useState([]) -> aqui guardaremos los productos
  - useEffect([]) -> se ejecuta una sola vez al cargar la pagina
  - fetch(url) -> llama a la API 
  - .then() -> convierte la respuesta en JSON
  - setProducts(data) -> guarda los productos en el estado
*/