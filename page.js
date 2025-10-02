"use client"
import React, { useState } from "react";


function App() {
  // sample product data
  const products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Headphones", price: 150 },
    { id: 3, name: "Smartphone", price: 800 }
  ];

  const [cart, setCart] = useState([]);

  // add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      <h1>🛍️ One Page Store</h1>

      <div className="store">
        {/* Products Section */}
        <div className="products">
          <h2>Products</h2>
          {products.map((product) => (
            <div key={product.id} className="product">
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>

        {/* Cart Section */}
        <div className="cart">
          <h2>Cart</h2>
          {cart.length === 0 ? (
            <p>No items yet</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - ${item.price}
                </li>
              ))}
            </ul>
          )}
          <h3>Total: ${total}</h3>
        </div>
      </div>
    </div>
  );
}

export default App;
