import { ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-identity">
          <Link to="/" className="brand footer-brand" aria-label="Vajirarama Library home">
            <img className="brand-logo" src="/vajirarama-seal.png" alt="Vajirarama temple seal" />
            <span className="brand-copy">
              <span className="brand-name">Vajirarama Library</span>
              <span className="brand-caption">COLOMBO 04 · SRI LANKA</span>
            </span>
          </Link>
          <p className="footer-blessing">A welcoming place to read, learn, and discover something new.</p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About the library</Link>
          <Link to="/catalogue">Browse catalogue</Link>
          <Link to="/availability">Book availability</Link>
        </div>

        <div className="footer-column">
          <h2>Visit</h2>
          <Link to="/hours">Opening hours</Link>
          <Link to="/contact">Contact & location</Link>
          <p className="footer-muted">Library address and contact details to be confirmed.</p>
        </div>

        <div className="footer-column footer-connect">
          <h2>Library</h2>
          <p>Find a quiet corner, follow your curiosity, and make time for a story.</p>
          <Link to="/catalogue" className="footer-explore">Find your next read <ArrowUpRight size={14} /></Link>
          <BookOpen className="footer-book-mark" size={24} strokeWidth={1.3} aria-hidden="true" />
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} Vajirarama Library</span>
        <span>With care for every reader.</span>
      </div>
    </footer>
  );
}
