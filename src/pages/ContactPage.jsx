import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <PageIntro
        eyebrow="We'd love to hear from you"
        title={<>A question, a thought,<br />or just <em>hello.</em></>}
        lead="Reach out to the library team. We’re always happy to help you find your way."
      />
      <section className="contact-section page-width">
        <div className="contact-details">
          <p className="eyebrow"><span className="eyebrow-line" /> Get in touch</p>
          <h2>Let’s start<br /><em>a conversation.</em></h2>
          <p className="contact-intro">For help with the catalogue, a visit, or anything else, send us a note and our team will be glad to assist.</p>
          <div className="contact-info-card"><span className="contact-icon"><MapPin size={18} /></span><div><span>FIND US</span><strong>Vajirarama Library</strong><small>Official address to be confirmed</small></div></div>
          <div className="contact-info-card"><span className="contact-icon"><Mail size={18} /></span><div><span>EMAIL</span><strong>Contact details to be confirmed</strong><small>Use the message form for this preview</small></div></div>
          <div className="contact-map">
            <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />
            <span className="map-dot"><MapPin size={18} fill="currentColor" /></span>
            <span className="map-label">VAJIRARAMA<br />LIBRARY</span><span className="map-park">COMMUNITY</span>
          </div>
          <p className="map-caption">Illustrative location graphic · add verified address and directions before launch.</p>
        </div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <span className="form-tag">SEND A NOTE</span>
          <h3>How can we help?</h3>
          <p>Fill in the details below and we’ll be in touch.</p>
          {submitted ? (
            <div className="form-success" role="status"><span><Check size={18} /></span><div><strong>Thanks for reaching out.</strong><p>This preview doesn’t send messages yet. Your form will connect to the library team when the backend is ready.</p></div><button type="button" className="text-arrow" onClick={() => setSubmitted(false)}>Write another note</button></div>
          ) : (
            <>
              <label>Your name<input required name="name" autoComplete="name" placeholder="How should we address you?" /></label>
              <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label>What’s on your mind?<span className="select-wrap"><select name="topic" defaultValue="General question"><option>General question</option><option>Catalogue or availability</option><option>Planning a visit</option><option>Something else</option><option>Choose a topic</option></select><ChevronDown size={15} /></span></label>
              <label>Your message<textarea required name="message" rows={4} placeholder="Write us a little note..." /></label>
              <button type="submit" className="primary-button form-submit">Send your message <ArrowRight size={16} /></button>
              <div className="form-privacy"><ShieldCheck size={15} /> Your details stay private. Sending will be enabled once the library API is connected.</div>
            </>
          )}
        </form>
      </section>
    </>
  );
}

export default ContactPage;
