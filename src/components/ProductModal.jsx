import { useEffect } from "react";
import { X, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { formatPrice } from "../utils/format.js";
import ProductArt from "./ProductArt.jsx";

export default function ProductModal({ product, onClose, onAdd }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
        <div className="modal-media">
          <ProductArt type={product.art} className="modal-art" />
        </div>
        <div className="modal-body">
          <p className="cat">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="tagline">{product.tagline}</p>
          <p className="modal-desc">{product.description}</p>
          <p className="price big">{formatPrice(product.price)}</p>
          <button
            className="btn btn-gold"
            onClick={() => {
              onAdd(product);
              onClose();
            }}
          >
            <ShoppingBag size={16} /> Add to bag
          </button>
          <ul className="perks">
            <li>
              <ShieldCheck size={16} /> Lifetime authenticity guarantee
            </li>
            <li>
              <Truck size={16} /> Complimentary insured delivery
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
