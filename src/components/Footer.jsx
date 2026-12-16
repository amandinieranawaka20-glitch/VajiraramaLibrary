import { Link } from "react-router-dom";
import { Facebook, Youtube } from "lucide-react";
import { navigation } from "../data/navigation";
import { templeAddress, templeLocation } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-identity">
          <Link to="/" className="brand footer-brand" aria-label="Siri Vajirārāma Library home">
            <img className="brand-logo" src="/vajirarama-seal.png" alt="" />
            <span className="brand-copy">
              <span className="brand-name">Siri Vajirārāma Library</span>
              <span className="brand-caption">{templeLocation}</span>
            </span>
          </Link>
          <p>Apārutā tesaṃ amatassa dvārā<br />Open are the doors to the deathless</p>
        </div>
        <nav className="footer-explore" aria-label="Footer navigation">
          <h2>Explore</h2>
          {navigation.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        </nav>
        <div className="footer-visit">
          <h2>Visit</h2>
          <p className="footer-address">{templeAddress}</p>
          <a href="tel:+94112592140">011 259 2140</a>
          <a href="mailto:library@vajirarama.lk">library@vajirarama.lk</a>
        </div>
        <div className="footer-connect">
          <h2>Connect</h2>
          <a href="https://www.facebook.com/share/1BJnNoDiqm/" target="_blank" rel="noreferrer">
            <Facebook size={16} /> Facebook
          </a>
          <a href="https://youtube.com/@sirivajiraramayacolombo0429?feature=shared" target="_blank" rel="noreferrer">
            <Youtube size={16} /> YouTube
          </a>
          <p className="footer-official">
            Official information is published at{" "}
            <a href="https://vajirarama.lk" target="_blank" rel="noreferrer">vajirarama.lk</a>
          </p>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} Siri Vajirārāma Library</span>
        <span>{templeAddress}</span>
      </div>
    </footer>
  );
}
