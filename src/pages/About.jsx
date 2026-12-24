import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import TechLogos from "../components/TechLogos";
import {
  PageHero,
  SectionHeader,
  WhyUsGrid,
  ProcessTimeline,
  IndustriesRow,
  CtaBand,
  ExpertiseGrid,
} from "../components/Sections";

const values = [
  { icon: "zap", title: "Innovation", text: "We continuously explore better ways to solve problems with technology." },
  { icon: "checkCircle", title: "Quality", text: "Reliable, tested and maintainable solutions, built to last." },
  { icon: "users", title: "Partnership", text: "We work closely with our clients through every stage of a project." },
  { icon: "eye", title: "Integrity", text: "Honest advice, transparent pricing and clear communication." },
];

function About() {
  useDocumentTitle("About Us");

  return (
    <>
      <PageHero
        crumb="About Us"
        label="About Us"
        title="Technology with purpose"
        text="We help businesses replace manual processes with reliable, well-engineered software."
      />

      <section className="section">
        <div className="container about-grid">
          <div>
            <span className="section-label">Who We Are</span>
            <h2 className="about-title">
              A technology partner for software and digital growth
            </h2>
            <p className="lead">
              Kathmandu IT Services builds custom web applications, mobile apps
              and database systems, and helps businesses grow online through
              SEO and digital marketing.
            </p>
            <p>
              We replace spreadsheets, paperwork and disconnected tools with
              secure systems your team actually enjoys using. Every project
              combines solid engineering with practical business thinking,
              so the software we deliver solves real problems and keeps
              delivering value long after launch.
            </p>
          </div>

          <div className="mv-cards">
            <div className="mv-card">
              <div className="icon-box">
                <Icon name="target" />
              </div>
              <h3>Our Mission</h3>
              <p>
                To make dependable, custom software accessible to businesses of
                every size, helping them work faster, smarter and more securely.
              </p>
            </div>
            <div className="mv-card mv-card-dark">
              <div className="icon-box icon-box-green">
                <Icon name="eye" />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the trusted technology partner businesses turn to when
                they need software that simply works.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader label="Our Values" title="What drives us" />
          <div className="values-grid">
            {values.map((v) => (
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

      <section className="section">
        <div className="container">
          <SectionHeader
            label="Our Expertise"
            title="The skills behind every project"
            text="Architecture, design and engineering expertise under one roof, so nothing gets lost between teams."
          />
          <ExpertiseGrid />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeader
            light
            label="Why Choose Us"
            title="Why businesses work with us"
          />
          <WhyUsGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader label="Our Process" title="How we deliver" />
          <ProcessTimeline />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeader label="Industries" title="Industries we serve" />
          <IndustriesRow />
          <div className="sub-section">
            <h3 className="sub-title center">Technologies we use</h3>
            <TechLogos />
          </div>
        </div>
      </section>

      <CtaBand title="Let's build something great together" />
    </>
  );
}

export default About;
