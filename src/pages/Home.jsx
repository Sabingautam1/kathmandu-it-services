import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Icon from "../components/Icon";
import DashboardMockup from "../components/DashboardMockup";
import TechLogos from "../components/TechLogos";
import BlogCard from "../components/BlogCard";
import { sortedPosts } from "../../shared/blog.js";
import {
  SectionHeader,
  ServiceCards,
  CapabilitiesGrid,
  WhyUsGrid,
  SolutionsGrid,
  IndustriesRow,
  ProcessTimeline,
  EngagementModels,
  FaqList,
  CtaBand,
  StandardsSection,
} from "../components/Sections";

const heroPoints = ["Free consultation", "Fixed-price quotes", "Ongoing support"];

function Home() {
  useDocumentTitle();

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <i className="live-dot" /> Software Development Company
            </span>

            <h1>
              <span className="text-blue">Software</span>, Apps &amp;{" "}
              <span className="text-green">Digital Growth</span> for Ambitious
              Businesses
            </h1>

            <p className="lead">
              We build custom web applications, mobile apps and database
              systems, then help you get found and grow with SEO and digital
              marketing. One partner for your entire digital presence.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get a Free Quote <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/services" className="btn btn-outline btn-lg">
                Explore Services
              </Link>
            </div>

            <ul className="hero-points">
              {heroPoints.map((p) => (
                <li key={p}>
                  <Icon name="checkCircle" size={18} /> {p}
                </li>
              ))}
            </ul>
          </div>

          <DashboardMockup />
        </div>
      </section>

      {/* TECH STRIP */}
      <section className="tech-strip">
        <div className="container">
          <p className="tech-strip-label">Built with modern, proven technologies</p>
          <TechLogos />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <SectionHeader
            label="Our Services"
            title="Everything you need to build and grow online"
            text="From the first database table to your first thousand customers, we handle software development and digital growth under one roof."
          />
          <ServiceCards />

          <div className="sub-section">
            <h3 className="sub-title">What's included</h3>
            <CapabilitiesGrid />
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section section-dark">
        <div className="container why-layout">
          <div className="why-intro">
            <SectionHeader
              light
              align="left"
              label="Why Choose Us"
              title="A technology partner you can rely on"
              text="We combine solid engineering with practical business thinking, delivering software that is secure, maintainable and genuinely useful to the people who use it every day."
            />
            <Link to="/about" className="btn btn-green">
              More about us <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <WhyUsGrid />
        </div>
      </section>

      {/* SOLUTIONS & INDUSTRIES */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            label="Solutions"
            title="Systems we build for businesses like yours"
            text="Every solution is customised to your workflows. Here are some of the systems we can design and develop."
          />
          <SolutionsGrid />

          <div className="industries-block">
            <h3 className="sub-title">Industries we serve</h3>
            <IndustriesRow />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container">
          <SectionHeader
            label="Our Process"
            title="A proven, transparent delivery process"
            text="Clear milestones and regular demos mean no surprises, just steady progress you can see."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* ENGINEERING STANDARDS */}
      <section className="section section-soft">
        <div className="container">
          <StandardsSection />
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="section">
        <div className="container">
          <SectionHeader
            label="How We Work"
            title="Flexible engagement models"
            text="Choose the approach that suits your project, budget and team."
          />
          <EngagementModels />
        </div>
      </section>

      {/* LATEST INSIGHTS */}
      <section className="section">
        <div className="container">
          <div className="section-head-row">
            <SectionHeader
              align="left"
              label="Insights"
              title="Latest from our blog"
              text="Practical advice on web applications, databases and business software."
            />
            <Link to="/blog" className="btn btn-outline">
              View all articles <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="blog-grid">
            {sortedPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-soft">
        <div className="container faq-layout">
          <div>
            <SectionHeader
              align="left"
              label="FAQ"
              title="Frequently asked questions"
              text="Can't find what you're looking for? Get in touch and we'll be happy to help."
            />
            <Link to="/contact" className="btn btn-outline">
              Ask a question
            </Link>
          </div>
          <FaqList />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export default Home;
