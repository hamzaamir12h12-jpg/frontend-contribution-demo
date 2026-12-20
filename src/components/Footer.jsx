import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="brand">
            <img src="/logo.svg" alt="" width="34" height="34" />
            <span>
              Maison <b>Aurelia</b>
            </span>
          </a>
          <p className="footer-note">
            Timeless luxury, crafted by hand since 1887. A fictional brand created for this demo project.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <a href="#collections">Collections</a>
          <a href="#boutique">Boutique</a>
          <a href="#atelier">Atelier</a>
        </div>

        <div>
          <h4>Client Care</h4>
          <a href="#home">Shipping</a>
          <a href="#home">Returns</a>
          <a href="#home">Warranty</a>
        </div>

        <div>
          <h4>Follow</h4>
          <div className="socials">
            <a href="#home" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#home" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#home" aria-label="Twitter">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Maison Aurelia. All rights reserved.</p>
    </footer>
  );
}
