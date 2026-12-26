import { useState } from "react";
import "./Home.css";

// Sample data: replace with your API data later
const products = [
  { id: 1, name: "Wireless headphones samsung", category: "Electronics", price: 2499, icon: "🎧" },
  { id: 2, name: "Smart watches", category: "Electronics", price: 3999, icon: "⌚" },
  { id: 3, name: "Running shoesss", category: "Fashion", price: 1899, icon: "👟" },
  { id: 4, name: "Backpack", category: "Fashion", price: 1299, icon: "🎒" },
  { id: 5, name: "Coffee cup", category: "Home", price: 349, icon: "☕" },
  { id: 6, name: "Desk-bench lamp", category: "Home", price: 899, icon: "💡" },
];

const categories = ["All", ...new Set(products.map((p) => p.category))];

const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function Home() {
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  const visible =
    category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <div className="home">
      <header className="nav">
        <strong className="logo">ShopEasy</strong>
        <span aria-live="polite">Cart ({cartCount})</span>
      </header>

      <section className="hero">
        <h1>Everyday things, fairly priced</h1>
        <p>Electronics, fashion and home essentials in one place.</p>
        <a href="#products" className="button">Shop products</a>
      </section>

      <main id="products">
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={c === category ? "active" : ""}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="grid">
          {visible.map((p) => (
            <li key={p.id} className="card">
              <div className="thumb" aria-hidden="true">{p.icon}</div>
              <h2>{p.name}</h2>
              <p>{formatPrice(p.price)}</p>
              <button className="button" onClick={() => setCartCount((n) => n + 1)}>
                Add to cart
              </button>
            </li>
          ))}
        </ul>
      </main>

      <footer>© {new Date().getFullYear()} ShopEasy</footer>
    </div>
  );
}