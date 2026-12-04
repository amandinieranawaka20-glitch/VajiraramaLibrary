import { ArrowRight, CalendarDays, Clock3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";

const hours = [
  { day: "Monday — Friday", time: "8:30 am — 5:00 pm" },
  { day: "Saturday", time: "9:00 am — 1:00 pm" },
  { day: "Sunday", time: "Closed", closed: true },
];

function HoursPage() {
  return (
    <>
      <PageIntro
        eyebrow="Come on in"
        title={<>Make a little<br /><em>time for reading.</em></>}
        lead="Find a quiet seat, browse at your own pace, or simply stop in and see where a book takes you."
      />
      <section className="hours-section page-width">
        <div className="hours-card">
          <div className="hours-card-heading"><div className="hours-icon"><Clock3 size={20} /></div><div><p className="eyebrow">Opening hours</p><h2>Our doors are open.</h2></div></div>
          <div className="hours-table">
            {hours.map((item) => <div className="hours-row" key={item.day}><span>{item.day}</span><strong className={item.closed ? "closed-time" : ""}>{item.time}</strong></div>)}
          </div>
          <div className="sample-warning"><Sparkles size={15} /><span>Sample hours only — please confirm official opening times before publishing.</span></div>
        </div>
        <div className="hours-side">
          <div className="hours-side-art"><CalendarDays size={26} /><span>MAKE SPACE<br />FOR A STORY</span><span className="hours-art-flower">✳</span></div>
          <div className="hours-side-copy"><p className="eyebrow"><span className="eyebrow-line" /> Your visit</p><h3>Come as you are.</h3><p>Browse, read, and take your time. For location details and directions, get in touch with the library.</p><Link to="/contact" className="text-arrow">Contact the library <ArrowRight size={15} /></Link></div>
        </div>
      </section>
    </>
  );
}

export default HoursPage;
