import { ArrowDown, ShieldCheck } from "lucide-react";

function ArchitectureSection() {
  return (
    <section className="architecture-section page-width">
      <div className="architecture-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> Built with care</p>
          <h2>Simple to use.<br /><em>Secure by design.</em></h2>
        </div>
        <p>The website keeps the public experience separate from Koha. A secure backend acts as the bridge, so private credentials stay server-side and only approved catalogue information is shown.</p>
      </div>
      <div className="architecture-image">
        <img src="/system-architecture.svg" alt="Architecture diagram: public React website connects over HTTPS to a Node.js and Express backend, which securely connects to the existing Koha library system and database." />
      </div>
      <a className="architecture-download" href="/system-architecture.svg" download>
        Download system architecture image <ArrowDown size={15} />
      </a>
      <p className="architecture-footnote"><ShieldCheck size={14} /> Koha and the backend connection shown are part of the planned architecture; this UI preview uses sample catalogue data.</p>
    </section>
  );
}

export default ArchitectureSection;
