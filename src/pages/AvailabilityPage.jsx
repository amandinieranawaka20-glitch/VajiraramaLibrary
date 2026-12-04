import { ArrowRight, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { books } from "../data/books";

function AvailabilityPage() {
  const availableCopies = books.reduce((total, book) => total + book.available, 0);
  return (
    <>
      <PageIntro
        eyebrow="Before you drop by"
        title={<>A little certainty<br />for <em>your next visit.</em></>}
        lead="Check the sample catalogue preview to see which titles are ready to find their way home with you."
      />
      <section className="availability-section page-width">
        <div className="availability-summary">
          <div><span className="summary-label">SAMPLE TITLES</span><strong>{books.length.toString().padStart(2, "0")}</strong><span>in this preview</span></div>
          <div><span className="summary-label">SAMPLE COPIES</span><strong>{availableCopies.toString().padStart(2, "0")}</strong><span>marked available</span></div>
          <div className="summary-note"><ShieldCheck size={20} /><p>Availability shown here is illustrative and does not reflect live Koha circulation records.</p></div>
        </div>
        <div className="availability-list">
          <div className="availability-list-head"><span>BOOK / AUTHOR</span><span>STATUS</span><span>DETAILS</span></div>
          {books.map((book) => (
            <div className="availability-row" key={book.id}>
              <div><Link to={`/books/${book.id}`}>{book.title}</Link><span>{book.author} · {book.category}</span></div>
              <span className={`availability-pill${book.available === 0 ? " unavailable" : ""}`}><span />{book.available > 0 ? `${book.available} of ${book.copies} available` : "All copies borrowed"}</span>
              <Link to={`/books/${book.id}`} className="row-link" aria-label={`See ${book.title} details`}><ArrowUpRight size={17} /></Link>
            </div>
          ))}
        </div>
        <div className="availability-help"><div className="help-mark"><BookOpen size={20} /></div><div><h3>Looking for something in particular?</h3><p>Our catalogue search can help you find a title, an author, or a new direction to explore.</p></div><Link to="/catalogue" className="outline-button">Search the catalogue <ArrowRight size={15} /></Link></div>
      </section>
    </>
  );
}

export default AvailabilityPage;
