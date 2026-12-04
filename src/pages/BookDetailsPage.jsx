import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import PageIntro from "../components/PageIntro";
import { books } from "../data/books";

function BookDetailsPage() {
  const { bookId } = useParams();
  const book = books.find((item) => item.id === bookId);
  if (!book) return <Navigate to="/catalogue" replace />;
  return (
    <>
      <div className="breadcrumb page-width"><Link to="/catalogue"><ArrowLeft size={14} /> Catalogue</Link><span>/</span><span>{book.title}</span></div>
      <section className="book-detail page-width">
        <div className={`detail-cover ${book.coverTone}`}>
          <span className="cover-topline">VAJIRARAMA · READING ROOM</span><span className="cover-decoration" />
          <span className="cover-title">{book.cover}</span><span className="cover-author">{book.author.toUpperCase()}</span><span className="cover-bottomline">A STORY TO KEEP</span>
        </div>
        <div className="detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {book.category} · {book.year}</p>
          <h1>{book.title}</h1>
          <p className="detail-byline">by <span>{book.author}</span></p>
          <p className="detail-description">{book.description}</p>
          <div className="detail-availability"><span className={`availability-light${book.available === 0 ? " light-off" : ""}`} /><div><strong>{book.available > 0 ? "Available to borrow" : "All copies are currently borrowed"}</strong><span>{book.available} of {book.copies} copies available · Sample data</span></div></div>
          <Link to="/availability" className="primary-button">Check availability <ArrowRight size={16} /></Link>
          <div className="detail-meta"><div><span>ISBN</span><strong>{book.isbn}</strong></div><div><span>Published</span><strong>{book.year}</strong></div><div><span>Collection</span><strong>{book.category}</strong></div></div>
        </div>
      </section>
      <section className="related-books page-width">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> Keep exploring</p><h2>More for <em>your shelf.</em></h2></div><Link to="/catalogue" className="text-arrow">View all books <ArrowRight size={15} /></Link></div>
        <div className="book-grid">{books.filter((item) => item.id !== book.id).slice(0, 3).map((item, index) => <BookCard key={item.id} book={item} index={index} />)}</div>
      </section>
    </>
  );
}

export default BookDetailsPage;
