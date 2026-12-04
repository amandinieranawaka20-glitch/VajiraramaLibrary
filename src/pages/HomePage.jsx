import { useState } from "react";
import { ArrowRight, ArrowUpRight, Clock3, Heart, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  function searchCatalogue(event) {
    event.preventDefault();
    navigate(`/catalogue${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ""}`);
  }

  return (
    <>
      <section className="hero page-width">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A library for curious minds</p>
          <h1>A little more<br />wonder in <em>every day.</em></h1>
          <p className="hero-description">
            Find a story to get lost in, a quiet corner to gather your thoughts, and a community that feels like yours.
          </p>
          <form className="hero-search" onSubmit={searchCatalogue}>
            <Search size={19} />
            <input
              aria-label="Search books, authors, or topics"
              placeholder="What would you like to read?"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit" aria-label="Search catalogue"><ArrowRight size={19} /></button>
          </form>
          <div className="hero-small-links">
            <Link to="/catalogue">Browse the catalogue <ArrowUpRight size={14} /></Link>
            <span>or</span>
            <Link to="/hours">come by for a visit</Link>
          </div>
        </div>
        <div className="hero-art" aria-label="An illustrated stack of books and a leafy branch">
          <div className="art-sun" />
          <div className="art-caption">A good day<br />starts with a page.</div>
          <div className="art-plant art-plant-one" />
          <div className="art-plant art-plant-two" />
          <div className="art-books">
            <div className="book-art book-art-one"><span>THE QUIET<br />BETWEEN</span><small>NOTES ON LIFE</small></div>
            <div className="book-art book-art-two"><span>FIELD<br />GUIDE</span><small>TO WONDER</small></div>
            <div className="book-art book-art-three"><span>THE<br />LONG WAY<br />HOME</span></div>
          </div>
          <div className="art-stamp"><span>READ</span><Heart size={13} fill="currentColor" /><span>GROW</span></div>
          <span className="art-spark art-spark-one">✳</span>
          <span className="art-spark art-spark-two">✳</span>
          <div className="art-floor" />
        </div>
        <div className="hero-counter"><span>01</span><i /> A place to belong</div>
      </section>

      <section className="welcome-strip">
        <div className="page-width welcome-inner">
          <div className="welcome-label"><span className="tiny-sun">✳</span> YOUR NEIGHBOURHOOD LIBRARY</div>
          <p>Come for the books.<br /><em>Stay for the feeling.</em></p>
          <Link to="/about" className="text-arrow">Get to know us <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="section page-width feature-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> A shelf worth wandering</p>
            <h2>Stories to meet<br />you <em>where you are.</em></h2>
          </div>
          <Link to="/catalogue" className="outline-button">Explore the catalogue <ArrowRight size={16} /></Link>
        </div>
        <div className="book-grid">
          {books.slice(0, 4).map((book, index) => <BookCard key={book.id} book={book} index={index} />)}
        </div>
      </section>

      <section className="visit-band">
        <div className="page-width visit-inner">
          <div className="visit-icon"><Clock3 size={21} /></div>
          <div>
            <p className="eyebrow">Take your time</p>
            <h2>There’s always room<br />for one more chapter.</h2>
          </div>
          <div className="visit-detail">
            <span className="visit-detail-label">PLAN A VISIT</span>
            <p>Find opening hours and a little help planning your first visit.</p>
            <Link to="/hours" className="text-arrow">See when we’re open <ArrowRight size={15} /></Link>
          </div>
          <div className="visit-decoration">✳</div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
