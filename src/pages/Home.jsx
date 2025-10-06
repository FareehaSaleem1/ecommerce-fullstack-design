import React from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <div>
      <section className="hero container">
        <h1>Discover new arrivals</h1>
        <p>Shop top electronics and accessories curated for you.</p>
      </section>

      <main className="container" style={{ marginTop: 20 }}>
        <h2 style={{ marginBottom: 12 }}>Featured</h2>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
    </div>
  );
}
