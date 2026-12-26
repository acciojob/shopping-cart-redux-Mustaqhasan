import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "../styles/App.css";
import { toggleWishlist, addToCart } from "../redux/cartSlice";

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.shopping.wishlist);

  return (
    <div className="container">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>Your wishlist is empty!</p>
      ) : (
        <div className="cards">
          {wishlist.map((item) => (
            <div className="new_card" key={item.id}>
              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <button onClick={() => dispatch(addToCart(item))}>
                Add to Cart
              </button>

              <button onClick={() => dispatch(toggleWishlist(item))}>
                Remove from Wishlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
