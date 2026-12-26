import React from "react";
import "./../styles/App.css";
import { Route, Routes } from "react-router-dom";
import Products from "./Products";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import Navbar from "./Navbar";
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
    </div>
  );
};

export default App;
