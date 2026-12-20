import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal.jsx";

const VOICES = [
  {
    name: "Isabelle Laurent",
    role: "Collector, Geneva",
    text: "The Tourbillon is the most beautiful object I own. It feels alive on the wrist.",
  },
  {
    name: "Rafael Moreno",
    role: "Architect, Madrid",
    text: "I proposed with the Étoile Solitaire. The service was as flawless as the stone itself.",
  },
  {
    name: "Amara Okafor",
    role: "Founder, Lagos",
    text: "Oud Nocturne has become my signature. People ask about it everywhere I go.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % VOICES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const v = VOICES[index];

  return (
    <section id="voices" className="section section-dark">
      <div className="container narrow">
        <Reveal className="section-head">
          <p className="eyebrow">Voices</p>
          <h2>
            Words from our <em>clients.</em>
          </h2>
        </Reveal>

        <Reveal>
          <figure className="voice" key={index}>
            <Quote className="quote-mark" size={44} />
            <blockquote>{v.text}</blockquote>
            <div className="stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <figcaption>
              <strong>{v.name}</strong>
              <span>{v.role}</span>
            </figcaption>
          </figure>

          <div className="dots">
            {VOICES.map((_, i) => (
              <button
                key={i}
                className={i === index ? "active" : ""}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
