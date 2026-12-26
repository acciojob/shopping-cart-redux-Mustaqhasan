import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "../styles/App.css";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  applyCoupon,
  removeCoupon,
} from "../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();

  const { cart, discount, couponCode, couponError } = useSelector(
    (state) => state.shopping,
  );

  const [code, setCode] = useState("");

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Calculate discount amount
  const discountAmount = subtotal * (discount / 100);

  // Calculate final total
  const total = subtotal - discountAmount;

  const handleCoupon = () => {
    dispatch(applyCoupon(code));
  };

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <div>
                <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                  -
                </button>

                <span> {item.quantity} </span>

                <button onClick={() => dispatch(increaseQuantity(item.id))}>
                  +
                </button>
              </div>

              <p>Item subtotal: ₹{item.price * item.quantity}</p>

              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Remove
              </button>
            </div>
          ))}

          <div className="summary">
            <h2>Price Details</h2>

            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

            <div>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter coupon code"
              />

              <button onClick={handleCoupon}>Apply Coupon</button>
            </div>

            {couponError && <p className="error">{couponError}</p>}

            {couponCode && (
              <div>
                <p>Applied Coupon: {couponCode}</p>

                <button
                  onClick={() => {
                    dispatch(removeCoupon());
                    setCode("");
                  }}
                >
                  Remove Coupon
                </button>
              </div>
            )}

            <p>Discount: -₹{discountAmount.toFixed(2)}</p>

            <h2>Final Total: ₹{total.toFixed(2)}</h2>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
