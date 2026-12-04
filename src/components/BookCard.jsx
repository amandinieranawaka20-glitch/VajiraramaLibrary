import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function BookCard({ book, index }) {
  return (
    <article className={`book-card book-card-${index % 4}`}>
      <Link to={`/books/${book.id}`} className={`book-cover ${book.coverTone}`} aria-label={`View ${book.title} by ${book.author}`}>
        <span className="cover-topline">VAJIRARAMA · READING ROOM</span>
        <span className="cover-decoration" />
        <span className="cover-title">{book.cover}</span>
        <span className="cover-author">{book.author.toUpperCase()}</span>
        <span className="cover-bottomline">A STORY TO KEEP</span>
      </Link>
      <div className="book-card-info">
        <span className="book-category">{book.category}</span>
        <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
        <p>by {book.author}</p>
        <div className="book-card-bottom">
          <span className={`availability-pill${book.available === 0 ? " unavailable" : ""}`}><span />{book.available > 0 ? `${book.available} available` : "Currently borrowed"}</span>
          <Link className="book-arrow" to={`/books/${book.id}`} aria-label={`View details for ${book.title}`}><ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
