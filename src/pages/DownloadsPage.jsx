import { Download } from "lucide-react";
import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";

const membershipForms = [
  { type: "Reverend", file: "/downloads/membership-reverend.pdf" },
  { type: "Common", file: "/downloads/membership-common.pdf" },
  { type: "Student", file: "/downloads/membership-student.pdf" },
];

function DownloadsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Downloads"
        title={<>Membership<br /><em>applications.</em></>}
        lead="The library website lists application forms for three membership categories."
        sections={pageSections.download}
      />
      <section className="downloads-section page-width" id="application-forms">
        <div className="download-grid">
          {membershipForms.map((form) => (
            <article className="download-card" key={form.type}>
              <span className="download-icon"><Download aria-hidden="true" /></span>
              <p className="eyebrow">Membership form</p>
              <h2>{form.type}</h2>
              <p>Membership application form (PDF).</p>
              <a href={form.file} download>
                Download application <Download size={15} />
              </a>
            </article>
          ))}
        </div>
        <p className="download-note" id="application-guidance">
          Forms are provided as published on the existing library website.
          Please contact the library to confirm the latest application
          requirements before submitting a form.
        </p>
      </section>
    </>
  );
}

export default DownloadsPage;
