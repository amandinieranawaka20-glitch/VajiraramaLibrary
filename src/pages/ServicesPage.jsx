import { ArrowUpRight, BookOpen, FileText, Headphones, Laptop, ScanLine, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";

const services = [
  {
    icon: BookOpen,
    title: "Online Public Access Catalogue",
    description: "Search the library catalogue and find guidance on locating or reserving a book.",
  },
  {
    icon: Laptop,
    title: "Digital library",
    description: "Read selected library books from home where access is permitted by copyright and library conditions.",
  },
  {
    icon: FileText,
    title: "Interlibrary loans",
    description: "A borrowing and lending service for libraries, available by request to academic staff and research workers.",
  },
  {
    icon: Laptop,
    title: "E-resources",
    description: "Library users can access the electronic resources provided by the library.",
  },
  {
    icon: FileText,
    title: "Electronic document supply",
    description: "Ask the library for help locating a journal article or book chapter not held in your library.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi facility",
    description: "Free Wi-Fi is available in the library for users accessing library and other online resources.",
  },
  {
    icon: ScanLine,
    title: "Photocopying service",
    description: "The library offers concessionary photocopying of library materials.",
  },
  {
    icon: ScanLine,
    title: "Scanning services",
    description: "Document scanning facilities are available to library users.",
  },
  {
    icon: Headphones,
    title: "Library support",
    description: "Request help with articles or other library-related questions when you cannot visit in person.",
  },
];

function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Library services"
        title={<>Support for reading,<br />learning and research.</>}
        lead="Explore the services described by the library. Contact the team to confirm current availability and how to request access."
        sections={pageSections.services}
      />
      <section className="services-section page-width" id="services">
        <div className="service-grid">
          {services.map(({ icon: Icon, title, description }) => (
            <article className="service-card" key={title}>
              <span className="service-icon"><Icon aria-hidden="true" /></span>
              <h2>{title}</h2>
              <p>{description}</p>
              <a href={`mailto:library@vajirarama.lk?subject=${encodeURIComponent(`Question about ${title}`)}`}>
                Ask the library <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <aside className="service-note" id="request-support">
          <p>
            Some action links on the old services page are unavailable or
            unclear. Contact the library to confirm current availability and
            request instructions.
          </p>
          <Link className="text-link" to="/contact-us">Contact the library <ArrowUpRight size={15} /></Link>
        </aside>
      </section>
    </>
  );
}

export default ServicesPage;
