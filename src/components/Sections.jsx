// Reusable page sections shared by Home, Services, About and Contact.
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  services,
  capabilities,
  whyUs,
  solutions,
  industries,
  process,
  engagementModels,
  faqs,
  standards,
  expertise,
  company,
} from "../../shared/content.js";
import CodeShowcase from "./CodeShowcase";
import Icon from "./Icon";

export function SectionHeader({ label, title, text, align = "center", light = false }) {
  return (
    <div className={`section-header align-${align}${light ? " is-light" : ""}`}>
      {label && <span className="section-label">{label}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({ label, title, text, crumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <Icon name="chevronRight" size={14} />
          <span>{crumb}</span>
        </nav>
        {label && <span className="section-label">{label}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export function ServiceCards() {
  return (
    <div className="service-cards">
      {services.map((s) => (
        <article className="service-card" key={s.slug}>
          <div className="service-card-head">
            <div className="icon-box icon-box-lg">
              <Icon name={s.icon} size={26} />
            </div>
            <span className="service-number">{s.number}</span>
          </div>
          <h3>{s.title}</h3>
          <p>{s.summary}</p>
          <ul className="check-list two-col">
            {s.features.map((f) => (
              <li key={f}>
                <Icon name="check" size={14} strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
          <Link to={`/services#${s.slug}`} className="link-arrow">
            Learn more <Icon name="arrowRight" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function CapabilitiesGrid() {
  return (
    <div className="capabilities-grid">
      {capabilities.map((c) => (
        <div className="capability" key={c.title}>
          <div className="icon-box">
            <Icon name={c.icon} />
          </div>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}

export function WhyUsGrid() {
  return (
    <div className="why-grid">
      {whyUs.map((w) => (
        <div className="why-card" key={w.title}>
          <div className="icon-box icon-box-dark">
            <Icon name={w.icon} />
          </div>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
        </div>
      ))}
    </div>
  );
}

export function SolutionsGrid() {
  return (
    <div className="solutions-grid">
      {solutions.map((s) => (
        <div className="solution-card" key={s.title}>
          <div className="icon-box icon-box-green">
            <Icon name={s.icon} size={20} />
          </div>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function IndustriesRow() {
  return (
    <ul className="industries">
      {industries.map((i) => (
        <li key={i.name}>
          <Icon name={i.icon} size={18} />
          {i.name}
        </li>
      ))}
    </ul>
  );
}

export function ProcessTimeline() {
  return (
    <ol className="timeline">
      {process.map((p) => (
        <li key={p.step}>
          <div className="timeline-dot">{p.step}</div>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function EngagementModels() {
  return (
    <div className="models-grid">
      {engagementModels.map((m) => (
        <div className={`model-card${m.featured ? " featured" : ""}`} key={m.title}>
          {m.featured && <span className="model-badge">Most flexible</span>}
          <div className="icon-box">
            <Icon name={m.icon} />
          </div>
          <h3>{m.title}</h3>
          <p>{m.text}</p>
          <ul className="check-list">
            {m.points.map((pt) => (
              <li key={pt}>
                <Icon name="check" size={14} strokeWidth={2.5} />
                {pt}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className={m.featured ? "btn btn-primary btn-block" : "btn btn-outline btn-block"}
          >
            Discuss your project
          </Link>
        </div>
      ))}
    </div>
  );
}

export function FaqList() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item${isOpen ? " open" : ""}`} key={f.q}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              {f.q}
              <Icon name="chevronDown" size={18} className="faq-chevron" />
            </button>
            {isOpen && <p>{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({
  title = "Ready to build your next system?",
  text = "Tell us about your project. We'll respond within one business day with a recommended approach, timeline and estimate, free of charge.",
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-cards">
          <Link to="/contact" className="cta-card">
            <div className="icon-box icon-box-solid-green">
              <Icon name="clipboard" />
            </div>
            <div>
              <strong>Make an enquiry</strong>
              <small>Request a free quote</small>
            </div>
            <Icon name="arrowRight" size={18} className="cta-card-arrow" />
          </Link>
          <a href={`mailto:${company.email}`} className="cta-card">
            <div className="icon-box icon-box-dark">
              <Icon name="mail" />
            </div>
            <div>
              <strong>Send us an email</strong>
              <small>{company.email}</small>
            </div>
            <Icon name="arrowRight" size={18} className="cta-card-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function StandardsSection() {
  return (
    <div className="standards-layout">
      <div>
        <span className="section-label">Engineering Standards</span>
        <h2 className="standards-title">We follow modern coding standards</h2>
        <p className="lead">
          Quality isn't an afterthought. Every project is built with the same
          engineering practices used by leading software teams, so your system
          is reliable today and easy to extend tomorrow.
        </p>
        <ul className="standards-list">
          {standards.map((st) => (
            <li key={st.title}>
              <div className="icon-box icon-box-sm icon-box-green">
                <Icon name="check" size={16} strokeWidth={2.4} />
              </div>
              <div>
                <strong>{st.title}</strong>
                <span>{st.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <CodeShowcase />
    </div>
  );
}

export function ExpertiseGrid() {
  return (
    <div className="expertise-grid">
      {expertise.map((e) => (
        <div className="expertise-card" key={e.title}>
          <div className="icon-box icon-box-lg">
            <Icon name={e.icon} size={26} />
          </div>
          <h3>{e.title}</h3>
          <ul className="check-list">
            {e.skills.map((sk) => (
              <li key={sk}>
                <Icon name="check" size={14} strokeWidth={2.5} />
                {sk}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
