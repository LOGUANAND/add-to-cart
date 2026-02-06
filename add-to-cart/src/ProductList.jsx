import React from "react";

export default function ProductList({ products, addToCart }) {
  return (
    <div className="md:col-span-2 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div key={product.id} className="bg-white p-4 rounded shadow">
          <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto mb-4" />
          <h2 className="text-lg font-semibold">{product.title.slice(0, 30)}...</h2>
          <p className="text-gray-600">${product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
