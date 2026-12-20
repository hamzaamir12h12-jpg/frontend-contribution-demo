import { Hammer, Gem, Award, Leaf } from "lucide-react";
import Reveal from "./Reveal.jsx";

const PILLARS = [
  {
    icon: Hammer,
    title: "Made by hand",
    text: "Every piece passes through the hands of at least twelve master artisans before it leaves the atelier.",
  },
  {
    icon: Gem,
    title: "Rarest materials",
    text: "18k gold, ethically sourced diamonds and full-grain hides chosen one by one.",
  },
  {
    icon: Award,
    title: "Lifetime promise",
    text: "Each creation is certified, serviced and restored for as long as you own it.",
  },
  {
    icon: Leaf,
    title: "Responsibly sourced",
    text: "Recycled precious metals and traceable stones, from mine to maison.",
  },
];

export default function Atelier() {
  return (
    <section id="atelier" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">The Atelier</p>
          <h2>
            Patience is our <em>greatest luxury.</em>
          </h2>
          <p className="section-sub">
            In a quiet workshop above the river, our artisans still work the way they did in 1887 —
            slowly, precisely, and without compromise.
          </p>
        </Reveal>

        <div className="pillars">
          {PILLARS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 90} className="pillar">
              <span className="pillar-icon">
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
