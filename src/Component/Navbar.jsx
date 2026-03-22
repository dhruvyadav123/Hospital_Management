import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const departments = [
  { icon: "❤️", label: "Cardiology", path: "/departments" },
  { icon: "🧠", label: "Neurology", path: "/departments" },
  { icon: "🦴", label: "Orthopedics", path: "/departments" },
  { icon: "🧴", label: "Dermatology", path: "/departments" },
  { icon: "👁️", label: "Ophthalmology", path: "/departments" },
];

const doctorLinks = [
  { icon: "👨‍⚕️", label: "Cardiologist", path: "/doctors" },
  { icon: "🩺", label: "Neurologist", path: "/doctors" },
  { icon: "🏋️", label: "Orthopedic", path: "/doctors" },
  { icon: "🦷", label: "Dentist", path: "/doctors" },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/service" },
];

function Dropdown({ label, items, onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <li className="mc-dropdown" ref={ref}>
      <button
        className="mc-nav-btn"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}{" "}
        <span className={`mc-arrow ${open ? "mc-up" : ""}`}>▾</span>
      </button>
      <div className={`mc-dropdown-menu ${open ? "mc-open" : ""}`} role="menu">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            role="menuitem"
            onClick={() => { setOpen(false); onNavigate && onNavigate(); }}
          >
            <span>{item.icon}</span> {item.label}
          </Link>
        ))}
      </div>
    </li>
  );
}

function MobAccordion({ label, items, onNavigate }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mc-mob-accordion">
      <button
        className={`mc-mob-acc-header ${open ? "mc-acc-open" : ""}`}
        onClick={() => setOpen((p) => !p)}
      >
        {label}
        <span className={`mc-arrow ${open ? "mc-up" : ""}`}>▾</span>
      </button>
      <div className={`mc-mob-acc-body ${open ? "mc-acc-body-open" : ""}`}>
        {items.map((item) => (
          <Link key={item.label} to={item.path} onClick={() => { setOpen(false); onNavigate && onNavigate(); }}>
            {item.icon} {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobOpen, setMobOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const close = () => {
      if (window.innerWidth > 900) setMobOpen(false);
    };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="mc-navbar" role="navigation" aria-label="Main navigation">
        <div className="mc-nav-inner">
          <Link to="/" className="mc-logo">
            <div className="mc-logo-icon">🏥</div>
            Medi<span className="mc-logo-accent">Care+</span>
          </Link>

          <ul className="mc-nav-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={isActive(link.path) ? "mc-active" : ""}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <Dropdown label="Departments" items={departments} />
            <Dropdown label="Doctors" items={doctorLinks} />

            <li>
              <Link
                to="/appointments"
                className={isActive("/appointments") ? "mc-active" : ""}
              >
                Appointments
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={isActive("/contact") ? "mc-active" : ""}
              >
                Contact
              </Link>
            </li>

            <li>
              <Link to="/login" className="mc-nav-btn mc-btn-login">Login</Link>
            </li>
          </ul>

          <button
            className={`mc-hamburger ${mobOpen ? "mc-hopen" : ""}`}
            onClick={() => setMobOpen((p) => !p)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mc-mobile-menu ${mobOpen ? "mc-mopen" : ""}`} role="dialog" aria-modal="true">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="mc-mob-link"
            onClick={() => setMobOpen(false)}
          >
            {link.label === "Home" ? "🏠" : link.label === "About" ? "ℹ️" : "🩺"} {link.label}
          </Link>
        ))}

        <MobAccordion label="🏥 Departments" items={departments} onNavigate={() => setMobOpen(false)} />
        <MobAccordion label="👨‍⚕️ Doctors" items={doctorLinks} onNavigate={() => setMobOpen(false)} />

        <Link to="/appointments" className="mc-mob-link" onClick={() => setMobOpen(false)}>📅 Appointments</Link>
        <Link to="/contact" className="mc-mob-link" onClick={() => setMobOpen(false)}>📞 Contact</Link>

        <div className="mc-mob-divider" />

        <div className="mc-mob-bottom">
          <Link to="/login" className="mc-mob-login" onClick={() => setMobOpen(false)}>🔐 Login</Link>
        </div>
      </div>
    </>
  );
}