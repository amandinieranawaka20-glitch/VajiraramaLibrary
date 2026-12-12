import { ArrowRight, BookOpen, Languages, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";

function CollectionPage() {
  return (
    <>
      <PageIntro
        eyebrow="The collection"
        title={<>A rich record<br />of <em>Buddhist learning.</em></>}
        lead="Built over generations, the library’s holdings bring together rare books, reference works, journals and manuscripts."
        sections={pageSections.collection}
      />
      <section className="collection-overview page-width" id="overview">
        <div className="collection-photo">
          <img src="/library-reading-room.jpg" alt="The Vajiraramaya library and its community" />
        </div>
        <div className="collection-copy">
          <p className="eyebrow">A collection with deep roots</p>
          <h2>From an early gift<br />to a research library.</h2>
          <p>
            The library began with the books collected by Venerable Pelene Siri
            Vajirañāṇa Mahānāyaka Thera. By the time the Oriental Library
            opened in 1924, the collection had grown to around 2,000 volumes.
            It has since developed into a substantial resource for study.
          </p>
          <p>
            The current library site describes approximately 10,000 volumes
            and a collection of 210 ola-leaf manuscripts. These figures are
            reproduced from the published collection overview.
          </p>
        </div>
      </section>
      <section className="collection-details" id="subjects">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Across many subjects</p>
              <h2>Materials for<br /><em>curious minds.</em></h2>
            </div>
            <p className="section-aside">
              Buddhist texts form the heart of the collection, alongside works
              that support broader historical, linguistic and comparative
              study.
            </p>
          </div>
          <div className="collection-feature-grid">
            <article><BookOpen /><h3>Buddhist studies</h3><p>Theravāda, Mahāyāna, Tibetan and Zen traditions, Buddhist philosophy and related scholarship.</p></article>
            <article><Languages /><h3>Languages and literature</h3><p>Sinhala and English literature, Pali and Sanskrit references, and dictionaries across several languages.</p></article>
            <article><ScrollText /><h3>Rare materials</h3><p>Ola-leaf manuscripts, historical books, journals and works connected with distinguished Buddhist scholars.</p></article>
          </div>
        </div>
      </section>
      <section className="digitization-section page-width" id="digitization">
        <img src="/collection/digitization.jpg" alt="A library building shown on the library website" />
        <div>
          <p className="eyebrow">Towards digitization</p>
          <h2>Care for fragile works.<br />Broaden access to knowledge.</h2>
          <p>
            The library describes a transition toward digital access, helping
            readers discover material while reducing handling of fragile
            holdings. Access to digitized material is subject to copyright and
            library conditions.
          </p>
          <Link className="text-link" to="/services">
            Explore library services <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <p className="source-credit page-width">Collection overview adapted from an article by Dr. Preethi Liyanage published on the library website.</p>
    </>
  );
}

export default CollectionPage;
