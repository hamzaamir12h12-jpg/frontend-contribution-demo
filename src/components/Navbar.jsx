import { useEffect, useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";

const LINKS = [
  ["Home", "#home"],
  ["Collections", "#collections"],
  ["Boutique", "#boutique"],
  ["Atelier", "#atelier"],
  ["Voices", "#voices"],
];

export default function Navbar({ count, onCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/logo.svg" alt="" width="34" height="34" />
          <span>
            Maison <b>Aurelia</b>
          </span>
        </a>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={onCart} aria-label={`Open cart, ${count} items`}>
            <ShoppingBag size={20} />
            {count > 0 && <span className="badge-count">{count}</span>}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
