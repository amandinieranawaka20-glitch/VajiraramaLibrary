import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

const heroSlides = [
  { src: "/hero/hero-1.jpg", alt: "The Vajirarama temple grounds" },
  { src: "/hero/hero-2.jpg", alt: "A quiet view of the temple stupa" },
  { src: "/hero/hero-3.jpg", alt: "Temple architecture beneath the trees" },
  { src: "/hero/hero-4.jpg", alt: "A peaceful Buddhist setting" },
  { src: "/hero/hero-5.jpg", alt: "The Vajirarama community" },
  { src: "/hero/hero-6.jpg", alt: "A detail from the temple grounds" },
  { src: "/hero/hero-7.jpg", alt: "A view of Vajirarama heritage" },
];

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero temple-hero" aria-label="Vajirarama Library welcome">
        <div className="hero-slides" aria-label="Temple image gallery">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.src}
              className={`hero-slide${index === activeSlide ? " active" : ""}`}
              src={slide.src}
              alt={slide.alt}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="page-width hero-content">
          <p className="eyebrow light">A place for reading & discovery</p>
          <h1>Find a little<br />room for <em>wonder.</em></h1>
          <p>Discover stories, ideas, and a welcoming place to learn in the heart of Colombo.</p>
          <div className="hero-actions">
            <Link to="/catalogue" className="button primary">Explore the catalogue <ArrowRight size={16} /></Link>
            <Link to="/hours" className="button ghost">Plan your visit <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-controls" aria-label="Hero image controls">
          <button type="button" aria-label="Previous image" onClick={() => setActiveSlide((activeSlide - 1 + heroSlides.length) % heroSlides.length)}><ArrowLeft size={16} /></button>
          <div className="hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                className={index === activeSlide ? "active" : ""}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === activeSlide}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
          <button type="button" aria-label="Next image" onClick={() => setActiveSlide((activeSlide + 1) % heroSlides.length)}><ArrowRight size={16} /></button>
        </div>
        <a className="scroll-cue" href="#welcome"><ChevronDown size={16} /> Scroll to explore</a>
      </section>

      <section className="section intro-section page-width" id="welcome">
        <div className="intro-heading">
          <p className="eyebrow">WELCOME TO VAJIRARAMA LIBRARY</p>
          <h2>A place for stories,<br />learning, and <em>belonging.</em></h2>
          <div className="divider">✦</div>
        </div>
        <div className="intro-copy">
          <p className="lead">A library is more than a collection of books. It is a quiet place to pause, to find a new idea, and to share in the joy of discovery.</p>
          <p>Whether you have a reading list or simply a little time to spare, there is room to make Vajirarama Library your own.</p>
          <Link to="/about" className="text-link">Discover our story <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="section cream-section">
        <div className="page-width">
          <div className="section-heading">
            <p className="eyebrow">A SHELF WORTH WANDERING</p>
            <h2>Stories to meet you<br />where you <em>are.</em></h2>
            <p>Browse a few reader favourites, or open the catalogue to see what else is waiting.</p>
          </div>
          <div className="book-grid">
            {books.slice(0, 3).map((book, index) => <BookCard key={book.id} book={book} index={index} />)}
          </div>
          <Link to="/catalogue" className="button outline">Browse all books <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="quote-section">
        <div className="page-width quote-inner">
          <span className="quote-symbol">“</span>
          <p>Somewhere between the covers, there is always room to begin again.</p>
          <span className="quote-attribution">A THOUGHT FOR EVERY READER</span>
        </div>
      </section>

      <section className="visit-band">
        <div className="page-width visit-inner">
          <div className="visit-icon"><Clock3 size={21} /></div>
          <div>
            <p className="eyebrow">TAKE YOUR TIME</p>
            <h2>There’s always room<br />for one more chapter.</h2>
          </div>
          <div className="visit-detail">
            <span className="visit-detail-label">PLAN A VISIT</span>
            <p>Find opening hours and a little help planning your first visit.</p>
            <Link to="/hours" className="text-link">See when we’re open <ArrowRight size={15} /></Link>
          </div>
          <div className="visit-decoration">☸</div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
