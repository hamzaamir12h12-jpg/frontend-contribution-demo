import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { formatPrice } from "../utils/format.js";
import ProductArt from "./ProductArt.jsx";

export default function CartDrawer({ open, items, onClose, onInc, onDec, onRemove, onCheckout }) {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open} aria-label="Shopping bag">
        <div className="drawer-head">
          <h3>Your Bag</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={42} />
            <p>Your bag is empty.</p>
            <small>Discover something extraordinary.</small>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((i) => (
                <li key={i.id} className="cart-item">
                  <div className="cart-thumb">
                    <ProductArt type={i.art} />
                  </div>
                  <div className="cart-meta">
                    <h4>{i.name}</h4>
                    <p>{formatPrice(i.price)}</p>
                    <div className="qty">
                      <button onClick={() => onDec(i.id)} aria-label="Decrease quantity">
                        <Minus size={14} />
                      </button>
                      <span>{i.qty}</span>
                      <button onClick={() => onInc(i.id)} aria-label="Increase quantity">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button className="icon-btn trash" onClick={() => onRemove(i.id)} aria-label={`Remove ${i.name}`}>
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="row">
                <span>Subtotal</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <small>Insured shipping and gift packaging included.</small>
              <button className="btn btn-gold wide" onClick={onCheckout}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
