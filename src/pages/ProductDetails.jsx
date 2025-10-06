import React from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return <div className="container"><p>Product not found</p></div>;
  }

  return (
    <div className="container" style={{ marginTop: 18 }}>
      <div className="product-details">
        <div className="prod-grid">
          <img className="prod-image" src={product.image} alt={product.name} />
          <div>
            <h1 style={{ marginTop: 0 }}>{product.name}</h1>
            <div style={{ marginTop:8, fontSize:18, fontWeight:700, color:"#0f62fe" }}>${product.price.toFixed(2)}</div>
            <p style={{ marginTop:12, color:"#374151" }}>{product.description}</p>
            <div style={{ marginTop:20 }}>
              <button className="btn btn-primary">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
