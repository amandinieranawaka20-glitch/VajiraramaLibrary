import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { navigation } from "../data/navigation";
import { templeLocation } from "../data/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  function closeMenu() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  function toggleMenu() {
    setMenuOpen((open) => !open);
    setOpenDropdown(null);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Siri Vajirarama Library home" onClick={closeMenu}>
          <img className="brand-logo" src="/vajirarama-seal.png" alt="" />
          <span className="brand-copy">
            <span className="brand-name">Siri Vajirārāma Library</span>
            <span className="brand-caption">{templeLocation}</span>
          </span>
        </Link>
        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const submenuId = `submenu-${item.to.replace(/\//g, "")}`;
            const isDropdownOpen = openDropdown === item.to;

            return (
              <div
                className={`nav-item${item.sections ? " has-dropdown" : ""}${isDropdownOpen ? " nav-item-open" : ""}`}
                key={item.to}
              >
                <div className="nav-item-main">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                  {item.sections && (
                    <button
                      type="button"
                      className="nav-dropdown-toggle"
                      aria-label={`Toggle ${item.label} sections`}
                      aria-expanded={isDropdownOpen}
                      aria-controls={submenuId}
                      onClick={() => setOpenDropdown(isDropdownOpen ? null : item.to)}
                    >
                      <ChevronDown size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {item.sections && (
                  <div className="nav-dropdown" id={submenuId}>
                    {item.sections.map((section) => (
                      <Link
                        key={section.id}
                        to={`${item.to}#${section.id}`}
                        onClick={closeMenu}
                      >
                        {section.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
