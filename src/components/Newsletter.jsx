import { useState } from "react";
import { Mail, Check } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
    setEmail("");
  };

  return (
    <section className="section">
      <div className="container">
        <Reveal className="newsletter">
          <p className="eyebrow">Private Circle</p>
          <h2>
            Join the <em>inner circle.</em>
          </h2>
          <p className="section-sub">
            Early access to new collections, private events and stories from the atelier.
          </p>

          {done ? (
            <p className="thanks">
              <Check size={18} /> Welcome to Maison Aurelia. Your invitation is on its way.
            </p>
          ) : (
            <form onSubmit={submit} className="news-form">
              <Mail size={18} className="news-icon" />
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button className="btn btn-gold" type="submit">
                Subscribe
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
