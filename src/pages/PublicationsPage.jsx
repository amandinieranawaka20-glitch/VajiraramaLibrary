import { ArrowRight, BookOpenText } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";

function PublicationsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Publications"
        title={<>Writing and research<br />from the library.</>}
        lead="The Publications page on the current website does not list any titles yet."
      />
      <section className="publications-empty page-width">
        <span className="publication-mark"><BookOpenText aria-hidden="true" /></span>
        <div>
          <h2>Publication records are being gathered.</h2>
          <p>
            We’ll add verified titles and access details when the library’s
            publication list is available. Until then, contact the library for
            help finding a publication.
          </p>
          <Link className="text-link" to="/contact-us">
            Contact the library <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default PublicationsPage;
