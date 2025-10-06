import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}>
        <img className="product-image" src={product.image} alt={product.name} />
      </Link>

      <div className="product-body">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-meta">
          <div className="price">${product.price.toFixed(2)}</div>
          <div className="rating">{product.rating} ★</div>
        </div>
      </div>
    </article>
  );
}
