import { ArrowRight, Sparkles } from "lucide-react";
import ProductArt from "./ProductArt.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={14} /> Haute Horlogerie · Since 1887
          </p>
          <h1>
            Timeless elegance,
            <br />
            <em>crafted in gold.</em>
          </h1>
          <p className="lead">
            Maison Aurelia creates watches, jewellery, fragrance and leather goods of rare
            distinction — each piece made by hand, made to be handed down.
          </p>
          <div className="hero-cta">
            <a href="#boutique" className="btn btn-gold">
              Explore the Boutique <ArrowRight size={16} />
            </a>
            <a href="#atelier" className="btn btn-ghost">
              Our Atelier
            </a>
          </div>
          <dl className="stats">
            <div>
              <dt>137</dt>
              <dd>Years of heritage</dd>
            </div>
            <div>
              <dt>72h</dt>
              <dd>Power reserve</dd>
            </div>
            <div>
              <dt>18k</dt>
              <dd>Solid gold</dd>
            </div>
          </dl>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-1" />
          <div className="orbit orbit-2" />
          <ProductArt type="watch" className="hero-watch" />
        </div>
      </div>
    </section>
  );
}
