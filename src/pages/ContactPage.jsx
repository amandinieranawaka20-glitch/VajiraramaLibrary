import { Mail, MapPin, Phone } from "lucide-react";
import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";
import { templeAddress } from "../data/site";

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title={<>We’re here to help<br />you find your way.</>}
        lead="Get in touch with Siri Vajirārāma Library about the collection, services or planning a visit."
        sections={pageSections.contact}
      />
      <section className="contact-section page-width" id="contact-details">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h2>Speak with<br /><em>the library team.</em></h2>
          <p>Use the contact details published on the library’s current website.</p>
        </div>
        <div className="contact-list">
          <a href="tel:+94112592140">
            <span><Phone aria-hidden="true" /></span>
            <div><small>Telephone</small><strong>011 259 2140</strong></div>
          </a>
          <a href="mailto:library@vajirarama.lk">
            <span><Mail aria-hidden="true" /></span>
            <div><small>Email</small><strong>library@vajirarama.lk</strong></div>
          </a>
          <div className="contact-address">
            <span><MapPin aria-hidden="true" /></span>
            <div><small>Address</small><strong>{templeAddress}</strong></div>
          </div>
        </div>
      </section>
      <section className="social-section" id="social">
        <div className="page-width social-content">
          <div><p className="eyebrow">Stay connected</p><h2>Follow the library</h2></div>
          <div className="social-links">
            <a href="https://www.facebook.com/share/1BJnNoDiqm/" target="_blank" rel="noreferrer">Facebook <span>↗</span></a>
            <a href="https://youtube.com/@sirivajiraramayacolombo0429?feature=shared" target="_blank" rel="noreferrer">YouTube <span>↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
