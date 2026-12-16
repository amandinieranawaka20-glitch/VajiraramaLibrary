import PageIntro from "../components/PageIntro";
import { pageSections } from "../data/navigation";

const persons = [
  {
    role: "Chief Patron",
    name: "Venerable Tirikunamale Ananda Mahānāyaka Thera",
    description: "Mahanayaka Thera of Amarapura Sri Dharmarakshitha Mahānikāya and Chief Monk of Siri Vajirārāmaya.",
    image: "/people/chief-patron.jpg",
    alt: "Portrait of Venerable Tirikunamale Ananda Mahānāyaka Thera",
  },
  {
    role: "Patron",
    name: "Venerable Siri Vajiraramaye Ňāṇasīha Thera",
    description: "Chief Consulter of Siri Vajirārāma Library.",
    image: "/people/patron.png",
    alt: "Portrait of Venerable Siri Vajiraramaye Ňāṇasīha Thera",
  },
  {
    role: "Chairman",
    name: "Mr. N. K. Illangakoon",
    description: "Chairman of the Siri Vajirārāma Library Development Committee.",
    image: "/people/chairman.jpg",
    alt: "Portrait of Mr. N. K. Illangakoon",
  },
];

function PersonsPage() {
  return (
    <>
      <PageIntro
        eyebrow="People of the library"
        title={<>Guided by service<br />and scholarship.</>}
        lead="The library’s leadership and development are supported by its patrons and the Library Development Committee."
        sections={pageSections.persons}
      />
      <section className="persons-section page-width" id="leadership">
        <div className="person-grid">
          {persons.map((person) => (
            <article className="person-card" key={person.role}>
              <img src={person.image} alt={person.alt} />
              <div className="person-card-copy">
                <p className="eyebrow">{person.role}</p>
                <h2>{person.name}</h2>
                <p>{person.description}</p>
              </div>
            </article>
          ))}
        </div>
        <figure className="committee-photo" id="committee">
          <img src="/people/library-committee.jpg" alt="Monks residing at Siri Vajirārāma and members of the Library Development Committee" />
          <figcaption>Monks residing at Siri Vajirārāma and members of the Library Development Committee</figcaption>
        </figure>
      </section>
    </>
  );
}

export default PersonsPage;
