import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Catalogue", to: "/catalogue" },
  { label: "Availability", to: "/availability" },
  { label: "Opening hours", to: "/hours" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Vajirarama Library home" onClick={closeMenu}>
          <img className="brand-logo" src="/vajirarama-seal.png" alt="Vajirarama temple seal" />
          <span className="brand-copy">
            <span className="brand-name">Vajirarama Library</span>
            <span className="brand-caption">COLOMBO 04 · SRI LANKA</span>
          </span>
        </Link>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/catalogue" className="header-search" onClick={closeMenu}>
            <Search size={16} /> Explore books
          </Link>
        </nav>
      </div>
    </header>
  );
}
