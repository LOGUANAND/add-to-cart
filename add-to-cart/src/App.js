import React, { useState } from 'react';
import './index.css';

const products = [
  { id: 1, name: 'T-shirt', price: 25 },
  { id: 2, name: 'Shoes', price: 50 },
  { id: 3, name: 'Hat', price: 15 },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">🛒 Add to Cart App</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="p-4 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-700">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold">🧺 Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-600 mt-2">Cart is empty</p>
        ) : (
          <ul className="list-disc list-inside mt-2">
            {cart.map((item, index) => (
              <li key={index}>{item.name} - ${item.price}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
