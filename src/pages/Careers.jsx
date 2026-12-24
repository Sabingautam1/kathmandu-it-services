import { useRef, useState } from "react";
import { company } from "../../shared/content.js";
import { cultureValues, hiringSteps, positions } from "../../shared/careers.js";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import { PageHero, SectionHeader } from "../components/Sections";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  position: positions[0]?.slug ?? "general",
  link: "",
  message: "",
  website: "", // honeypot – hidden from humans
};

function PositionCard({ job, onApply }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`job-card${open ? " open" : ""}`}>
      <div className="job-head">
        <div>
          <h3>{job.title}</h3>
          <div className="job-tags">
            <span><Icon name="clock" size={14} /> {job.type}</span>
            <span><Icon name="pin" size={14} /> {job.location}</span>
            <span><Icon name="trendUp" size={14} /> {job.level}</span>
          </div>
        </div>
        <div className="job-actions">
          <button
            type="button"
            className="btn btn-outline"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Hide details" : "View details"}
            <Icon name="chevronDown" size={16} className="job-caret" />
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onApply(job.slug)}>
            Apply now
          </button>
        </div>
      </div>

      <p className="job-summary">{job.summary}</p>

      {open && (
        <div className="job-details">
          <div>
            <h4>What you'll do</h4>
            <ul className="check-list">
              {job.responsibilities.map((r) => (
                <li key={r}>
                  <Icon name="check" size={14} strokeWidth={2.5} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>What we're looking for</h4>
            <ul className="check-list">
              {job.requirements.map((r) => (
                <li key={r}>
                  <Icon name="check" size={14} strokeWidth={2.5} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}

function Careers() {
  useDocumentTitle("Careers");
  const formRef = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState("");

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const applyFor = (slug) => {
    setForm((f) => ({ ...f, position: slug }));
    setStatus("idle");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setServerMessage("");

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setForm(emptyForm);
        setErrors({});
        return;
      }

      setErrors(body.errors || {});
      setServerMessage(
        body.errors ? "Please fix the highlighted fields." : body.error || "Something went wrong."
      );
      setStatus("error");
    } catch {
      setServerMessage(`Couldn't reach the server. Please email your application to ${company.email}.`);
      setStatus("error");
    }
  }

  const fieldClass = (name) => (errors[name] ? "field has-error" : "field");

  return (
    <>
      <PageHero
        crumb="Careers"
        label="Careers"
        title="Build software that matters"
        text="Join a team that designs and builds web applications and database systems businesses depend on every day."
      />

      {/* CULTURE */}
      <section className="section">
        <div className="container">
          <SectionHeader
            label="Why Join Us"
            title="A great place to grow as an engineer"
            text="We're a small, focused team, which means real responsibility, modern tools and the chance to see your work make a difference."
          />
          <div className="values-grid">
            {cultureValues.map((v) => (
              <div className="value-card" key={v.title}>
                <div className="icon-box">
                  <Icon name={v.icon} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="section section-soft" id="positions">
        <div className="container">
          <SectionHeader
            label="Open Positions"
            title={positions.length ? "Current openings" : "No open positions right now"}
            text={
              positions.length
                ? "Don't see the right role? Send a general application below. We're always happy to hear from talented people."
                : "We're not actively hiring at the moment, but we'd still love to hear from you. Send a general application below."
            }
          />
          <div className="job-list">
            {positions.map((job) => (
              <PositionCard key={job.slug} job={job} onApply={applyFor} />
            ))}
          </div>
        </div>
      </section>

      {/* HIRING PROCESS */}
      <section className="section">
        <div className="container">
          <SectionHeader label="Hiring Process" title="Simple and respectful" />
          <ol className="hiring-steps">
            {hiringSteps.map((s, i) => (
              <li key={s.title}>
                <span>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="section section-soft" ref={formRef} id="apply">
        <div className="container apply-container">
          {status === "success" ? (
            <div className="form-success" role="status">
              <div className="icon-box icon-box-lg icon-box-solid-green">
                <Icon name="check" />
              </div>
              <h2>Application received, thank you!</h2>
              <p>We review every application and will get back to you as soon as possible.</p>
              <button type="button" className="btn btn-outline" onClick={() => setStatus("idle")}>
                Submit another application
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <h2>Apply now</h2>
                <p>Fields marked * are required.</p>
              </div>

              <label className={fieldClass("position")}>
                <span>Position *</span>
                <select value={form.position} onChange={update("position")}>
                  {positions.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title}
                    </option>
                  ))}
                  <option value="general">General application</option>
                </select>
                {errors.position && <em>{errors.position}</em>}
              </label>

              <div className="form-row">
                <label className={fieldClass("name")}>
                  <span>Full name *</span>
                  <input type="text" autoComplete="name" value={form.name} onChange={update("name")} aria-invalid={!!errors.name} />
                  {errors.name && <em>{errors.name}</em>}
                </label>
                <label className={fieldClass("email")}>
                  <span>Email *</span>
                  <input type="email" autoComplete="email" value={form.email} onChange={update("email")} aria-invalid={!!errors.email} />
                  {errors.email && <em>{errors.email}</em>}
                </label>
              </div>

              <div className="form-row">
                <label className={fieldClass("phone")}>
                  <span>Phone</span>
                  <input type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} aria-invalid={!!errors.phone} />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
                <label className={fieldClass("link")}>
                  <span>CV / portfolio / LinkedIn / GitHub link *</span>
                  <input type="url" placeholder="https://" value={form.link} onChange={update("link")} aria-invalid={!!errors.link} />
                  {errors.link && <em>{errors.link}</em>}
                </label>
              </div>

              <label className={fieldClass("message")}>
                <span>Tell us about yourself *</span>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={!!errors.message}
                  maxLength={5000}
                  placeholder="Your experience, what you're looking for, and why you'd like to join us."
                />
                {errors.message && <em>{errors.message}</em>}
              </label>

              <input
                type="text"
                name="website"
                className="hp-field"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={update("website")}
              />

              {status === "error" && serverMessage && (
                <p className="form-error" role="alert">
                  {serverMessage}
                </p>
              )}

              <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
                {status === "sending" ? "Submitting…" : "Submit Application"}
                {status !== "sending" && <Icon name="arrowRight" size={18} />}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export default Careers;
