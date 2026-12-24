import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { services } from "../../shared/content.js";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import DashboardMockup from "../components/DashboardMockup";
import SchemaMockup from "../components/SchemaMockup";
import { PhoneMockup, SerpMockup, CampaignMockup } from "../components/ServiceMockups";
import TechLogos from "../components/TechLogos";
import {
  PageHero,
  SectionHeader,
  CapabilitiesGrid,
  SolutionsGrid,
  EngagementModels,
  CtaBand,
} from "../components/Sections";

const visuals = {
  "web-applications": <DashboardMockup />,
  "database-systems": <SchemaMockup />,
  "app-development": <PhoneMockup />,
  seo: <SerpMockup />,
  "digital-marketing": <CampaignMockup />,
};

function Services() {
  useDocumentTitle("Services");
  const { hash } = useLocation();

  // Support deep links like /services#database-systems
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <PageHero
        crumb="Services"
        label="Our Services"
        title="Software & digital growth services"
        text="Web and mobile apps, database systems, SEO and digital marketing, everything you need to build, run and grow your business online."
      />

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          className={`section service-detail${i % 2 ? " section-soft reverse" : ""}`}
        >
          <div className="container service-detail-grid">
            <div className="service-detail-copy">
              <div className="icon-box icon-box-lg">
                <Icon name={s.icon} size={26} />
              </div>
              <span className="section-label">Service {s.number}</span>
              <h2>{s.title}</h2>
              <p className="lead">{s.description}</p>

              <ul className="check-list two-col">
                {s.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={14} strokeWidth={2.5} />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="deliverables">
                <span>What you get:</span>
                {s.deliverables.map((d) => (
                  <em key={d}>{d}</em>
                ))}
              </div>

              <Link to={`/contact?service=${s.slug}`} className="btn btn-primary">
                Enquire about {s.short} <Icon name="arrowRight" size={16} />
              </Link>
            </div>

            <div className="service-detail-visual">{visuals[s.slug]}</div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Capabilities"
            title="Everything your project needs"
            text="Design, development, integration, hosting and support, all under one roof."
          />
          <CapabilitiesGrid />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Solutions"
            title="Systems we build"
            text="Ready-to-tailor solutions for common business needs."
          />
          <SolutionsGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Engagement Models"
            title="Work with us your way"
          />
          <EngagementModels />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Technology"
            title="Our technology stack"
            text="We use modern, well-supported technologies chosen for security, performance and long-term maintainability."
          />
          <TechLogos variant="grid" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export default Services;
