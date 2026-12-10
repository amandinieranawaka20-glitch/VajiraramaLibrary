

function PageIntro({ eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <div className="page-width">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-lead">{lead}</p>
      </div>
    </section>
  );
}

export default PageIntro;
