

function PageIntro({ eyebrow, title, lead }) {
  return (
    <div className="page-intro page-width">
      <p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-lead">{lead}</p>
    </div>
  );
}

export default PageIntro;
