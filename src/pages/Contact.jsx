import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  company,
  services,
  engagementTypes,
  budgetRanges,
  whatsappUrl,
} from "../../shared/content.js";
import { WhatsAppIcon } from "../components/WhatsApp";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import { PageHero } from "../components/Sections";

const nextSteps = [
  "We review your enquiry and reply within one business day.",
  "A short discovery call to understand your requirements.",
  "You receive a proposal with scope, timeline and fixed quote.",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  engagement: "new-project",
  services: [],
  budget: "",
  message: "",
  website: "", // honeypot – hidden from humans
};

function Contact() {
  useDocumentTitle("Contact");
  const [params] = useSearchParams();

  // Pre-select a service when arriving from /contact?service=cyber-security
  const [form, setForm] = useState(() => {
    const pre = params.get("service");
    return services.some((s) => s.slug === pre)
      ? { ...emptyForm, services: [pre] }
      : emptyForm;
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState("");

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const toggleService = (slug) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(slug)
        ? f.services.filter((s) => s !== slug)
        : [...f.services, slug],
    }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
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
      setServerMessage(`Couldn't reach the server. Please email us at ${company.email}.`);
      setStatus("error");
    }
  }

  const fieldClass = (name) => (errors[name] ? "field has-error" : "field");

  return (
    <>
      <PageHero
        crumb="Contact"
        label="Contact Us"
        title="Let's talk about your project"
        text="Tell us what you need and we'll get back to you within one business day with a recommended approach and a free estimate."
      />

      <section className="section">
        <div className="container contact-grid">
          <aside className="contact-aside">
            <div className="contact-card">
              <h3>Contact information</h3>

              {company.offices.map((o) => (
                <div className="office-card" key={o.code}>
                  <div className="office-card-head">
                    <span className="office-code">{o.code}</span>
                    <b>{o.label}</b>
                  </div>
                  <div className="office-row">
                    <Icon name="pin" size={16} /> {o.address}
                  </div>
                  <a className="office-row" href={`mailto:${o.email}`}>
                    <Icon name="mail" size={16} /> {o.email}
                  </a>
                </div>
              ))}

              {company.phone && (
                <a className="contact-line" href={`tel:${company.phone.replace(/\s/g, "")}`}>
                  <div className="icon-box icon-box-sm"><Icon name="phone" size={18} /></div>
                  <div><small>Phone</small><strong>{company.phone}</strong></div>
                </a>
              )}

              {company.whatsapp && (
                <a className="contact-line" href={whatsappUrl()} target="_blank" rel="noreferrer">
                  <div className="icon-box icon-box-sm icon-box-whatsapp"><WhatsAppIcon size={18} /></div>
                  <div><small>WhatsApp</small><strong>Chat with us on WhatsApp</strong></div>
                </a>
              )}



              <div className="contact-line">
                <div className="icon-box icon-box-sm"><Icon name="clock" size={18} /></div>
                <div><small>Business hours</small><strong>{company.hours}</strong></div>
              </div>
            </div>

            <div className="contact-card contact-card-dark">
              <h3>What happens next?</h3>
              <ol className="next-steps">
                {nextSteps.map((step, i) => (
                  <li key={step}>
                    <span>{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* CONTACT FORM */}
          {status === "success" ? (
            <div className="form-success" role="status">
              <div className="icon-box icon-box-lg icon-box-solid-green">
                <Icon name="check" />
              </div>
              <h2>Thanks, we've got your message.</h2>
              <p>We'll be in touch within one business day.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStatus("idle")}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <h2>Request a free quote</h2>
                <p>Fields marked * are required.</p>
              </div>

              <fieldset className="field">
                <legend>How would you like to work with us?</legend>
                <div className="choice-row">
                  {engagementTypes.map((t) => (
                    <label
                      key={t.value}
                      className={`choice${form.engagement === t.value ? " selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name="engagement"
                        value={t.value}
                        checked={form.engagement === t.value}
                        onChange={update("engagement")}
                      />
                      {t.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={fieldClass("services")}>
                <legend>Which services are you interested in?</legend>
                <div className="choice-row">
                  {services.map((s) => {
                    const selected = form.services.includes(s.slug);
                    return (
                      <label
                        key={s.slug}
                        className={`choice${selected ? " selected" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleService(s.slug)}
                        />
                        <Icon name={s.icon} size={16} /> {s.title}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="form-row">
                <label className={fieldClass("name")}>
                  <span>Name *</span>
                  <input
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update("name")}
                    aria-invalid={!!errors.name}
                    required
                  />
                  {errors.name && <em>{errors.name}</em>}
                </label>

                <label className={fieldClass("email")}>
                  <span>Email *</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update("email")}
                    aria-invalid={!!errors.email}
                    required
                  />
                  {errors.email && <em>{errors.email}</em>}
                </label>
              </div>

              <div className="form-row">
                <label className={fieldClass("phone")}>
                  <span>Phone</span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>

                <label className={fieldClass("company")}>
                  <span>Company</span>
                  <input
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={update("company")}
                  />
                  {errors.company && <em>{errors.company}</em>}
                </label>
              </div>

              <label className={fieldClass("budget")}>
                <span>Budget</span>
                <select value={form.budget} onChange={update("budget")}>
                  {budgetRanges.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={fieldClass("message")}>
                <span>Tell us about your project *</span>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  aria-invalid={!!errors.message}
                  maxLength={5000}
                  required
                />
                {errors.message && <em>{errors.message}</em>}
              </label>

              {/* Honeypot: hidden from users and screen readers */}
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

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send Enquiry"}
                {status !== "sending" && <Icon name="arrowRight" size={18} />}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export default Contact;
