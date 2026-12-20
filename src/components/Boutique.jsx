import { Eye, Plus } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { formatPrice } from "../utils/format.js";
import ProductArt from "./ProductArt.jsx";
import Reveal from "./Reveal.jsx";

export default function Boutique({ category, setCategory, onAdd, onView }) {
  const items = category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  return (
    <section id="boutique" className="section section-dark">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">The Boutique</p>
          <h2>
            Pieces made to be <em>treasured.</em>
          </h2>
        </Reveal>

        <div className="tabs" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              className={`tab ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {items.map((p) => (
            <article key={p.id} className="product">
              <div className="product-media">
                {p.badge && <span className="tag">{p.badge}</span>}
                <ProductArt type={p.art} className="product-art" />
                <button className="quick" onClick={() => onView(p)} aria-label={`Quick view ${p.name}`}>
                  <Eye size={16} /> Quick view
                </button>
              </div>
              <div className="product-info">
                <p className="cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p className="tagline">{p.tagline}</p>
                <div className="product-foot">
                  <span className="price">{formatPrice(p.price)}</span>
                  <button className="add" onClick={() => onAdd(p)} aria-label={`Add ${p.name} to cart`}>
                    <Plus size={16} /> Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
