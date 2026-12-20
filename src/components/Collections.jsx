import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../data/products.js";
import ProductArt from "./ProductArt.jsx";
import Reveal from "./Reveal.jsx";

export default function Collections({ onPick }) {
  return (
    <section id="collections" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">The Collections</p>
          <h2>
            Four worlds, <em>one signature.</em>
          </h2>
        </Reveal>

        <div className="collection-grid">
          {COLLECTIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <button className="collection-card" onClick={() => onPick(c.name)}>
                <ProductArt type={c.art} className="collection-art" />
                <div className="collection-text">
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <span className="link-arrow">
                    Discover <ArrowUpRight size={16} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
