import { ArrowRight, BookOpen, Heart, LibraryBig, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import ArchitectureSection from "../components/ArchitectureSection";
import PageIntro from "../components/PageIntro";

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="A little about us"
        title={<>A library is more<br />than <em>books on shelves.</em></>}
        lead="It’s a place to pause, to discover something unexpected, and to feel part of something bigger."
      />
      <section className="about-story page-width">
        <div className="about-image">
          <div className="about-image-sun" />
          <div className="about-image-frame"><LibraryBig size={78} strokeWidth={0.9} /></div>
          <span className="about-image-caption">A place for every kind of curious.</span>
          <span className="about-image-number">01 / OUR STORY</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Rooted in community</p>
          <h2>Knowledge shared<br />is <em>knowledge grown.</em></h2>
          <p>Vajirarama Library is imagined as a welcoming home for books, ideas, and the people who bring them to life. Whether you arrive with a reading list or just a little time to spare, there’s room to make the library your own.</p>
          <p>Our shelves invite you to explore widely — from local voices and timeless classics to new ideas for every age and interest.</p>
          <Link className="text-arrow" to="/catalogue">Find your next read <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className="values-section">
        <div className="page-width">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> What we believe</p><h2>Open doors.<br /><em>Open minds.</em></h2></div>
            <p className="section-aside">A good library makes knowledge accessible, discovery joyful, and every visitor feel welcome.</p>
          </div>
          <div className="values-grid">
            <div className="value-card"><span>01</span><BookOpen size={22} /><h3>Curiosity for all</h3><p>Room to explore, learn, and find a book that speaks to you.</p></div>
            <div className="value-card"><span>02</span><Heart size={22} /><h3>Community first</h3><p>A shared space shaped by the people who read, learn, and gather here.</p></div>
            <div className="value-card"><span>03</span><Sparkles size={22} /><h3>Always discovering</h3><p>Fresh perspectives and familiar favourites, side by side.</p></div>
          </div>
        </div>
      </section>
      <ArchitectureSection />
    </>
  );
}

export default AboutPage;
