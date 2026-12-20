import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Collections from "./components/Collections.jsx";
import Boutique from "./components/Boutique.jsx";
import Atelier from "./components/Atelier.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import ProductModal from "./components/ProductModal.jsx";

const STORAGE_KEY = "maison-aurelia-cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable — the cart simply won't persist */
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((p) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === p.id);
      if (found) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { id: p.id, name: p.name, price: p.price, art: p.art, qty: 1 }];
    });
    setToast(`${p.name} added to your bag`);
  }, []);

  const inc = (id) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const dec = (id) =>
    setCart((c) => c.flatMap((i) => (i.id === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i])));
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const pickCategory = (name) => {
    setCategory(name);
    document.getElementById("boutique")?.scrollIntoView({ behavior: "smooth" });
  };

  const checkout = () => {
    setCart([]);
    setCartOpen(false);
    setToast("Thank you — this is a demo, no payment was taken.");
  };

  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <>
      <Navbar count={count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Collections onPick={pickCategory} />
        <Boutique category={category} setCategory={setCategory} onAdd={add} onView={setViewing} />
        <Atelier />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onCheckout={checkout}
      />
      <ProductModal product={viewing} onClose={() => setViewing(null)} onAdd={add} />

      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}
