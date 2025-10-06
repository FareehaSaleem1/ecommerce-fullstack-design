import React from "react";

export default function Cart() {
  return (
    <div className="container" style={{ marginTop: 18 }}>
      <h1>Shopping Cart</h1>
      <div style={{ marginTop: 12 }} className="cart-empty">
        Your cart is empty. Add products from the listing to see them here.
      </div>
    </div>
  );
}
