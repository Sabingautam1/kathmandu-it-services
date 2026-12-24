import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { company, services, whatsappUrl } from "../../shared/content.js";
import { WhatsAppIcon } from "./WhatsApp";
import Logo from "./Logo";
import Icon from "./Icon";

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-items">
          {company.offices.map((o) => (
            <a key={o.code} href={`mailto:${o.email}`} className="topbar-email">
              <Icon name="mail" size={14} />
              <em className="office-code">{o.code}</em> {o.email}
            </a>
          ))}
          {company.whatsapp && (
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="topbar-whatsapp">
              <WhatsAppIcon size={14} /> {company.phone}
            </a>
          )}
        </div>
        <span className="topbar-hours">
          <Icon name="clock" size={14} /> {company.hours}
        </span>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <TopBar />
      <header className={`navbar${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label={`${company.name} – home`} onClick={close}>
            <Logo />
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="primary-nav" className="nav-menu" onClick={close}>
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About Us
            </NavLink>

            <div className="nav-dropdown">
              <NavLink to="/services" className="nav-link">
                Services <Icon name="chevronDown" size={14} className="nav-caret" />
              </NavLink>
              <div className="dropdown-panel">
                {services.map((s) => (
                  <Link key={s.slug} to={`/services#${s.slug}`} className="dropdown-item">
                    <div className="icon-box icon-box-sm">
                      <Icon name={s.icon} size={18} />
                    </div>
                    <div>
                      <strong>{s.title}</strong>
                      <small>{s.summary}</small>
                    </div>
                  </Link>
                ))}
                <Link to="/services" className="dropdown-all">
                  View all services <Icon name="arrowRight" size={14} />
                </Link>
              </div>
            </div>

            <NavLink to="/blog" className="nav-link">
              Blog
            </NavLink>
            <NavLink to="/careers" className="nav-link">
              Careers
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>

            <Link to="/contact" className="btn btn-primary nav-cta">
              Get a Free Quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Navbar;
