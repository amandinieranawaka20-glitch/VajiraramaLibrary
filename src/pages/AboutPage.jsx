import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the library"
        title={<>A tradition of learning<br />and preserving knowledge.</>}
        lead="Siri Vajirārāma Library is a Buddhist research library shaped by a long tradition of scholarship, teaching and care for books."
        sections={pageSections.about}
      />
      <section className="history-section page-width" id="history">
        <div className="history-image">
          <img src="/collection/historic-library.jpg" alt="Buildings at Vajiraramaya in Bambalapitiya" />
        </div>
        <div className="history-copy">
          <p className="eyebrow">Our beginnings</p>
          <h2>From a scholar’s books<br />to a public library.</h2>
          <p>
            Venerable Pelene Siri Vajirañāṇa Mahānāyaka Thera founded
            Vajiraramaya in 1901. A lifelong reader, he built a personal
            collection through inherited books and gifts from supporters.
          </p>
          <p>
            That collection became the foundation of the temple’s Oriental
            Library. It was formally opened on 15 July 1924, making Buddhist
            learning and reference works available to the public.
          </p>
          <Link className="text-link" to="/collection">
            Learn about the collection <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="about-purpose" id="purpose">
        <div className="page-width purpose-content">
          <p className="eyebrow">A place for study</p>
          <h2>Preserving the past.<br /><em>Opening paths to learning.</em></h2>
          <p>
            Today the library brings together Buddhist texts, scholarship,
            literature and works across many other fields. Its continuing work
            includes caring for rare materials and making knowledge easier to
            discover.
          </p>
          <Link className="button button-dark" to="/services">
            See library services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
