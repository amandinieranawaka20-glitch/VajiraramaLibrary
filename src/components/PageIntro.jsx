
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function PageIntro({ eyebrow, title, lead, sections = [] }) {
  const { pathname, hash } = useLocation();
  const activeSection = hash.slice(1) || sections[0]?.id;

  useEffect(() => {
    const sectionId = hash.slice(1);
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [pathname, hash]);

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content page-width">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="page-lead">{lead}</p>}
        </div>
      </section>
      {sections.length > 0 && (
        <nav className="page-subnav" aria-label="Page sections">
          <div className="page-width page-subnav-list">
            {sections.map((section) => (
              <Link
                className={`page-subnav-link${section.id === activeSection ? " active" : ""}`}
                key={section.id}
                to={{ pathname, hash: `#${section.id}` }}
              >
                {section.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}

export default PageIntro;
