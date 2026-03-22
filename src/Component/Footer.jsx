import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube,
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaArrowRight,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

  .ft-root {
    background: #0d1117;
    color: #8a9ab5;
    font-family: 'DM Sans', sans-serif;
    width: 100%;
  }

  /* top accent bar */
  .ft-accent {
    height: 4px;
    background: linear-gradient(90deg, #1a73e8, #673ab7, #1a73e8);
    background-size: 200% 100%;
    animation: ft-shimmer 3s linear infinite;
  }
  @keyframes ft-shimmer {
    0%   { background-position: 0% 0%; }
    100% { background-position: 200% 0%; }
  }

  .ft-wrap {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
    box-sizing: border-box;
  }

  /* newsletter strip */
  .ft-newsletter {
    background: linear-gradient(135deg, rgba(26,115,232,0.15), rgba(103,58,183,0.15));
    border-bottom: 1px solid rgba(255,255,255,0.06);
    padding: 28px 0;
  }
  .ft-nl-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
  }
  .ft-nl-text h4 { color: #fff; font-size: 1.05rem; font-weight: 700; margin: 0 0 4px; }
  .ft-nl-text p  { font-size: .88rem; margin: 0; color: #7a8aaa; }
  .ft-nl-form { display: flex; gap: 10px; flex-wrap: wrap; }
  .ft-nl-input {
    padding: 10px 16px;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 10px;
    color: #fff; font-size: .9rem;
    font-family: 'DM Sans', sans-serif;
    outline: none; min-width: 220px;
    transition: border .2s;
  }
  .ft-nl-input::placeholder { color: rgba(255,255,255,0.35); }
  .ft-nl-input:focus { border-color: #1a73e8; }
  .ft-nl-btn {
    padding: 10px 22px;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 10px;
    font-size: .9rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer; white-space: nowrap;
    transition: opacity .2s;
  }
  .ft-nl-btn:hover { opacity: .88; }

  /* main grid */
  .ft-main { padding: 56px 0 48px; }
  .ft-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr 1.4fr;
    gap: 40px;
  }

  /* brand col */
  .ft-brand-link {
    display: inline-flex; align-items: center; gap: 10px;
    text-decoration: none; margin-bottom: 18px;
  }
  .ft-brand-icon {
    width: 40px; height: 40px;
    background: rgba(26,115,232,0.15);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem; border: 1px solid rgba(26,115,232,0.25);
  }
  .ft-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.45rem; font-weight: 800; color: #fff;
  }
  .ft-brand-name span { color: #fbbf24; }
  .ft-brand-desc { font-size: .88rem; line-height: 1.75; margin-bottom: 22px; color: #6a7a95; }

  .ft-socials { display: flex; gap: 8px; }
  .ft-social {
    width: 36px; height: 36px; border-radius: 10px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.08);
    display: flex; align-items: center; justify-content: center;
    color: #8a9ab5; font-size: .85rem;
    text-decoration: none;
    transition: all .2s;
  }
  .ft-social:hover { transform: translateY(-2px); }
  .ft-social-fb:hover    { background: #1877f2; border-color: #1877f2; color: #fff; }
  .ft-social-tw:hover    { background: #1da1f2; border-color: #1da1f2; color: #fff; }
  .ft-social-ig:hover    { background: linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888); border-color: #dc2743; color: #fff; }
  .ft-social-li:hover    { background: #0a66c2; border-color: #0a66c2; color: #fff; }
  .ft-social-yt:hover    { background: #ff0000; border-color: #ff0000; color: #fff; }

  /* col headings */
  .ft-col-title {
    color: #fff; font-size: 1rem; font-weight: 700;
    margin: 0 0 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid rgba(26,115,232,0.3);
    display: inline-block;
  }

  /* links */
  .ft-links { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
  .ft-link {
    display: flex; align-items: center; gap: 7px;
    color: #6a7a95; text-decoration: none;
    font-size: .88rem; transition: color .2s, gap .2s;
  }
  .ft-link:hover { color: #60a5fa; gap: 10px; }
  .ft-link-arrow { font-size: .7rem; opacity: .6; transition: opacity .2s; }
  .ft-link:hover .ft-link-arrow { opacity: 1; }

  /* contact */
  .ft-contact-list { display: flex; flex-direction: column; gap: 16px; }
  .ft-contact-row  { display: flex; align-items: flex-start; gap: 12px; }
  .ft-contact-icon {
    width: 32px; height: 32px; border-radius: 8px;
    background: rgba(26,115,232,0.12);
    display: flex; align-items: center; justify-content: center;
    color: #60a5fa; font-size: .8rem; flex-shrink: 0;
    margin-top: 1px;
  }
  .ft-contact-text p { margin: 0; font-size: .85rem; line-height: 1.65; color: #6a7a95; }
  .ft-contact-text p + p { margin-top: 2px; }

  /* divider */
  .ft-divider { height: 1px; background: rgba(255,255,255,0.06); }

  /* bottom bar */
  .ft-bottom {
    padding: 20px 0;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 14px;
  }
  .ft-copy { font-size: .82rem; color: #4a5a72; }
  .ft-bottom-links { display: flex; gap: 20px; flex-wrap: wrap; }
  .ft-bottom-link {
    font-size: .82rem; color: #4a5a72;
    text-decoration: none; transition: color .2s;
  }
  .ft-bottom-link:hover { color: #60a5fa; }

  /* badge strip */
  .ft-badges {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 0; flex-wrap: wrap;
  }
  .ft-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 8px; padding: 6px 12px;
    font-size: .78rem; color: #6a7a95;
  }
  .ft-badge span { font-size: .85rem; }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .ft-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
  }
  @media (max-width: 640px) {
    .ft-grid   { grid-template-columns: 1fr; gap: 28px; }
    .ft-wrap   { padding-left: 16px; padding-right: 16px; }
    .ft-bottom { flex-direction: column; text-align: center; }
    .ft-bottom-links { justify-content: center; }
    .ft-nl-inner { flex-direction: column; align-items: flex-start; }
    .ft-nl-input { min-width: 0; width: 100%; }
    .ft-nl-form  { width: 100%; }
    .ft-nl-btn   { width: 100%; text-align: center; }
    .ft-badges   { justify-content: center; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const quickLinks = [
  { label: "Home",         path: "/" },
  { label: "About Us",     path: "/about" },
  { label: "Services",     path: "/service" },
  { label: "Departments",  path: "/departments" },
  { label: "Our Doctors",  path: "/doctors" },
  { label: "Appointments", path: "/appointments" },
  { label: "Contact Us",   path: "/contact" },
];

const depts = [
  "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
  "Dermatology", "Ophthalmology", "Gynecology", "Emergency Care",
];

const socials = [
  { Icon: FaFacebookF, cls: "ft-social-fb" },
  { Icon: FaTwitter,   cls: "ft-social-tw" },
  { Icon: FaInstagram, cls: "ft-social-ig" },
  { Icon: FaLinkedinIn,cls: "ft-social-li" },
  { Icon: FaYoutube,   cls: "ft-social-yt" },
];

const badges = [
  { emoji: "🏥", label: "NABH Accredited" },
  { emoji: "🔬", label: "NABL Certified" },
  { emoji: "🛡️", label: "ISO 9001:2015" },
  { emoji: "🏆", label: "Top Hospital 2024" },
];

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Footer() {
  return (
    <>
      <style>{css}</style>
      <footer className="ft-root">
        <div className="ft-accent" />

        {/* Newsletter Strip */}
        <div className="ft-newsletter">
          <div className="ft-wrap">
            <div className="ft-nl-inner">
              <div className="ft-nl-text">
                <h4>Stay Updated with Health Tips & News</h4>
                <p>Subscribe to our newsletter for the latest medical insights</p>
              </div>
              <div className="ft-nl-form">
                <input className="ft-nl-input" type="email" placeholder="Enter your email address" />
                <button className="ft-nl-btn">Subscribe →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="ft-main">
          <div className="ft-wrap">
            <div className="ft-grid">

              {/* Brand */}
              <div>
                <Link to="/" className="ft-brand-link">
                  <div className="ft-brand-icon">🏥</div>
                  <span className="ft-brand-name">Medi<span>Care+</span></span>
                </Link>
                <p className="ft-brand-desc">
                  Providing world-class healthcare with compassion, innovation, and integrity since 1999.
                  Your health is our top priority — trusted by 50,000+ patients.
                </p>
                <div className="ft-socials">
                  {socials.map(({ Icon, cls }, i) => (
                    <a key={i} href="#" className={`ft-social ${cls}`}><Icon /></a>
                  ))}
                </div>

                {/* Badges */}
                <div className="ft-badges" style={{ marginTop: 20 }}>
                  {badges.map((b, i) => (
                    <div key={i} className="ft-badge">
                      <span>{b.emoji}</span> {b.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="ft-col-title">Quick Links</h3>
                <ul className="ft-links">
                  {quickLinks.map((l) => (
                    <li key={l.path}>
                      <Link to={l.path} className="ft-link">
                        <FaArrowRight className="ft-link-arrow" /> {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Departments */}
              <div>
                <h3 className="ft-col-title">Departments</h3>
                <ul className="ft-links">
                  {depts.map((d) => (
                    <li key={d}>
                      <Link to="/departments" className="ft-link">
                        <FaArrowRight className="ft-link-arrow" /> {d}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="ft-col-title">Contact Info</h3>
                <div className="ft-contact-list">
                  <div className="ft-contact-row">
                    <div className="ft-contact-icon"><FaMapMarkerAlt /></div>
                    <div className="ft-contact-text">
                      <p>123 Healthcare Avenue, Medical District,</p>
                      <p>Mumbai — 400001, India</p>
                    </div>
                  </div>
                  <div className="ft-contact-row">
                    <div className="ft-contact-icon"><FaPhoneAlt /></div>
                    <div className="ft-contact-text">
                      <p>+91 123 456 7890</p>
                      <p>+91 987 654 3210 (Ambulance)</p>
                    </div>
                  </div>
                  <div className="ft-contact-row">
                    <div className="ft-contact-icon"><FaEnvelope /></div>
                    <div className="ft-contact-text">
                      <p>info@medicareplus.com</p>
                      <p>appointments@medicareplus.com</p>
                    </div>
                  </div>
                  <div className="ft-contact-row">
                    <div className="ft-contact-icon"><FaClock /></div>
                    <div className="ft-contact-text">
                      <p>Mon – Sat: 8:00 AM – 10:00 PM</p>
                      <p style={{ color: "#f87171" }}>Emergency: 24/7 Available</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="ft-divider" />

        {/* Bottom Bar */}
        <div className="ft-wrap">
          <div className="ft-bottom">
            <p className="ft-copy">© {new Date().getFullYear()} MediCare+ Hospital. All rights reserved.</p>
            <div className="ft-bottom-links">
              <a href="#" className="ft-bottom-link">Privacy Policy</a>
              <a href="#" className="ft-bottom-link">Terms of Service</a>
              <a href="#" className="ft-bottom-link">Cookie Policy</a>
              <a href="#" className="ft-bottom-link">Sitemap</a>
            </div>
          </div>
        </div>

      </footer>
    </>
  );
}