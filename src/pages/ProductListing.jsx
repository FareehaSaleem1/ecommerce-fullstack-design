import React from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ProductListing() {
  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent:"space-between", alignItems:"center", margin: "18px 0" }}>
        <h1>Products</h1>
        <div style={{ color:"#6b7280" }}>Showing {products.length} items</div>
      </div>

      <div className="products-grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
