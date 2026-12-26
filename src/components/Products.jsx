import React from "react";
import { useDispatch } from "react-redux";
import "../styles/App.css";
import { addToCart, toggleWishlist } from "../redux/cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 },
];

const Products = () => {
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="products">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>

            <p>Price: ₹{product.price}</p>

            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>

            <button onClick={() => dispatch(toggleWishlist(product))}>
              Add to Wishlist
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
