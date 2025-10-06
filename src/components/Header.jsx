import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">Shopra</Link>

        <div className="search">
          <input type="search" placeholder="Search products..." aria-label="Search" />
        </div>

        <div className="header-actions">
          <Link to="/products" className="btn btn-ghost">Products</Link>
          <Link to="/cart" className="btn btn-primary">Cart</Link>
        </div>
      </div>
    </header>
  );
}
