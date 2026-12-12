import { ArrowRight, BookOpen, Landmark, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <>
      <section className="home-banner">
        <div className="home-banner-content page-width">
          <p className="eyebrow">A centre for Buddhist learning and research</p>
          <h1>Siri Vajirārāma<br />Library</h1>
          <p className="home-motto">Apārutā tesaṃ amatassa dvārā</p>
          <p className="home-translation">Open are the doors to the deathless</p>
          <Link className="button button-light" to="/collection">
            Explore the collection <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="home-intro page-width">
        <div className="home-intro-heading">
          <p className="eyebrow">A living heritage</p>
          <h2>Knowledge gathered<br />across generations.</h2>
        </div>
        <div className="home-intro-copy">
          <p>
            Rooted in the scholarly tradition of Siri Vajirārāma, the library
            preserves Buddhist learning and a wide-ranging collection for
            readers, students and researchers.
          </p>
          <Link className="text-link" to="/about">
            Discover the library’s history <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="heritage-band">
        <div className="page-width heritage-grid">
          <article>
            <Landmark aria-hidden="true" />
            <span className="heritage-year">1901</span>
            <h3>A temple founded</h3>
            <p>Vajiraramaya was established by Venerable Pelene Siri Vajirañāṇa Mahānāyaka Thera.</p>
          </article>
          <article>
            <BookOpen aria-hidden="true" />
            <span className="heritage-year">1924</span>
            <h3>A library opened</h3>
            <p>The Oriental Library opened to the public, with an early collection of around 2,000 books.</p>
          </article>
          <article>
            <ScrollText aria-hidden="true" />
            <span className="heritage-year">Today</span>
            <h3>Preserving knowledge</h3>
            <p>The collection brings together rare books, journals and ola-leaf manuscripts.</p>
          </article>
        </div>
      </section>

      <section className="home-links page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore the library</p>
            <h2>Find your way<br />to <em>something meaningful.</em></h2>
          </div>
        </div>
        <div className="home-link-grid">
          <Link to="/collection"><span>01</span><strong>Collection</strong><small>Explore the library’s subjects and heritage</small><ArrowRight /></Link>
          <Link to="/services"><span>02</span><strong>Services</strong><small>Learn about support for readers and researchers</small><ArrowRight /></Link>
          <Link to="/persons"><span>03</span><strong>Persons</strong><small>Meet the library’s patrons and leadership</small><ArrowRight /></Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
