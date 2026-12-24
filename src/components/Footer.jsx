import { Link } from "react-router-dom";
import { company, services, whatsappUrl } from "../../shared/content.js";
import { WhatsAppIcon } from "./WhatsApp";
import Logo from "./Logo";
import Icon from "./Icon";

const year = new Date().getFullYear();
const socials = Object.entries(company.social).filter(([, url]) => url);

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-about">
          <Logo size={40} onDark />
          <p>{company.tagline}</p>
          {socials.length > 0 && (
            <div className="footer-social">
              {socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
                  <Icon name={name} size={16} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          {services.map((s) => (
            <Link key={s.slug} to={`/services#${s.slug}`}>
              {s.title}
            </Link>
          ))}
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          {company.phone && (
            <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
              <Icon name="phone" size={16} /> {company.phone}
            </a>
          )}
          {company.whatsapp && (
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={16} /> WhatsApp us
            </a>
          )}
          {company.offices.map((o) => (
            <div className="footer-office-block" key={o.code}>
              <b className="footer-office">{o.label}</b>
              <span>
                <Icon name="pin" size={16} /> {o.address}
              </span>
              <a href={`mailto:${o.email}`}>
                <Icon name="mail" size={16} /> {o.email}
              </a>
            </div>
          ))}
          <span>
            <Icon name="clock" size={16} /> {company.hours}
          </span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {company.name}. All rights reserved.
        </span>
        <span>Web · Mobile · Databases · SEO · Digital Marketing</span>
      </div>
    </footer>
  );
}

export default Footer;
