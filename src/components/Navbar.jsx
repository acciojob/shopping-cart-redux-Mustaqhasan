import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../styles/App.css";
const Navbar = () => {
  const cart = useSelector((state) => state.shopping.cart);

  const wishlist = useSelector((state) => state.shopping.wishlist);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlist.length;

  return (
    <nav className="navbar">
      <h2>My Shopping App</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">Cart ({cartCount})</Link>

        <Link to="/wishlist">Wishlist ({wishlistCount})</Link>
      </div>
    </nav>
  );
};

export default Navbar;
