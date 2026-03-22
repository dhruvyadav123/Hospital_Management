import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock,
  FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn,
  FaWhatsapp, FaPaperPlane, FaCheckCircle,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

  .ct-root { font-family: 'DM Sans', sans-serif; }

  .ct-wrap {
    width: 100%; max-width: 1280px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }
  .ct-wrap-sm {
    width: 100%; max-width: 720px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }

  /* ── HERO ── */
  .ct-hero {
    position: relative; background: #0d1117;
    color: #fff; padding: 88px 0;
  }
  .ct-hero-bg { position: absolute; inset: 0; }
  .ct-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
  .ct-hero-bg::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(10,36,99,0.88), rgba(80,20,130,0.78));
  }
  .ct-hero-inner { position: relative; z-index: 1; max-width: 680px; }
  .ct-hero h1 {
    font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 900;
    margin: 0 0 14px; line-height: 1.15;
  }
  .ct-hero-sub  { font-size: clamp(1rem, 2vw, 1.2rem); color: #d1d5db; margin-bottom: 12px; }
  .ct-hero-desc { font-size: .98rem; color: #9ca3af; line-height: 1.75; }

  /* ── INFO CARDS ── */
  .ct-info-sec { padding: 64px 0; background: #fff; }
  .ct-info-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
  }
  .ct-info-card {
    background: #f8faff; border-radius: 18px; padding: 28px 20px;
    text-align: center;
    border: 2px solid transparent;
    transition: border-color .25s, box-shadow .25s, transform .25s;
  }
  .ct-info-card:hover {
    border-color: #c7d7fb;
    box-shadow: 0 8px 28px rgba(26,115,232,0.1);
    transform: translateY(-4px);
  }
  .ct-info-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px; font-size: 1.1rem;
  }
  .ct-info-title { font-weight: 700; color: #1a1a2e; font-size: 1rem; margin-bottom: 8px; }
  .ct-info-line  { font-size: .85rem; color: #5a6a85; line-height: 1.65; margin: 0; }

  /* ── FORM + MAP SECTION ── */
  .ct-main { padding: 64px 0; background: #f8faff; }
  .ct-layout {
    display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: start;
  }

  /* ── FORM CARD ── */
  .ct-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 28px rgba(0,0,0,0.08);
    padding: 36px 36px 32px;
  }
  .ct-card-title {
    display: flex; align-items: center; gap: 10px;
    font-size: 1.3rem; font-weight: 800; color: #1a1a2e;
    margin: 0 0 26px;
  }

  /* success */
  .ct-success {
    display: flex; align-items: center; gap: 12px;
    background: #f0fdf4; border: 1.5px solid #86efac;
    border-radius: 12px; padding: 14px 18px;
    margin-bottom: 22px; color: #166534;
    font-size: .93rem; font-weight: 600;
    animation: ct-pop .35s ease;
  }
  @keyframes ct-pop { from{opacity:0;transform:scale(.97)} to{opacity:1;transform:scale(1)} }

  /* form grid */
  .ct-form-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 16px; margin-bottom: 16px;
  }

  /* label */
  .ct-label {
    display: block; font-size: .82rem; font-weight: 700;
    color: #374151; margin-bottom: 7px; letter-spacing: .3px;
  }
  /* inputs */
  .ct-input, .ct-textarea {
    width: 100%; padding: 11px 14px;
    border: 2px solid #e5e9f5; border-radius: 12px;
    font-size: .93rem; font-family: 'DM Sans', sans-serif;
    color: #1a1a2e; background: #f8faff; outline: none;
    transition: border .2s, box-shadow .2s, background .2s;
    box-sizing: border-box;
  }
  .ct-input:focus, .ct-textarea:focus {
    border-color: #1a73e8; background: #fff;
    box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
  }
  .ct-input::placeholder, .ct-textarea::placeholder { color: #c4c9d9; }
  .ct-textarea { resize: none; }

  /* submit */
  .ct-submit {
    width: 100%; padding: 13px 0; margin-top: 8px;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 12px;
    font-size: 1rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif; cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 9px;
    box-shadow: 0 4px 20px rgba(26,115,232,0.3);
    transition: opacity .2s, transform .2s;
  }
  .ct-submit:hover { opacity: .9; transform: translateY(-1px); }

  /* ── RIGHT COLUMN ── */
  .ct-right { display: flex; flex-direction: column; gap: 20px; }

  .ct-map-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 28px rgba(0,0,0,0.08);
    overflow: hidden;
  }
  .ct-map-card iframe { width: 100%; height: 300px; display: block; border: none; }

  .ct-social-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 28px rgba(0,0,0,0.08);
    padding: 24px 24px 22px;
  }
  .ct-social-title { font-weight: 700; color: #1a1a2e; font-size: 1rem; margin: 0 0 16px; }
  .ct-socials { display: flex; gap: 10px; flex-wrap: wrap; }
  .ct-social {
    width: 42px; height: 42px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 1rem; text-decoration: none;
    transition: transform .2s, opacity .2s;
  }
  .ct-social:hover { transform: translateY(-2px); opacity: .88; }

  /* quick contact strip */
  .ct-quick-card {
    background: linear-gradient(135deg, rgba(26,115,232,0.07), rgba(103,58,183,0.07));
    border: 1.5px solid rgba(26,115,232,0.15);
    border-radius: 20px; padding: 22px 24px;
  }
  .ct-quick-title { font-weight: 700; color: #1a1a2e; font-size: 1rem; margin: 0 0 14px; }
  .ct-quick-row {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 10px;
  }
  .ct-quick-row:last-child { margin-bottom: 0; }
  .ct-quick-icon {
    width: 34px; height: 34px; border-radius: 9px;
    background: rgba(26,115,232,0.1);
    display: flex; align-items: center; justify-content: center;
    color: #1a73e8; font-size: .82rem; flex-shrink: 0;
  }
  .ct-quick-text { font-size: .87rem; color: #5a6a85; }
  .ct-quick-text strong { color: #1a1a2e; display: block; font-size: .82rem; margin-bottom: 1px; }

  /* ── CTA ── */
  .ct-cta {
    padding: 72px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; text-align: center;
  }
  .ct-cta h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; margin: 0 0 12px; }
  .ct-cta p  { font-size: 1.05rem; opacity: .88; margin-bottom: 28px; }
  .ct-cta-btn {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 14px 36px; background: #fff; color: #1a73e8;
    border-radius: 50px; font-weight: 700; font-size: 1rem;
    text-decoration: none;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    transition: transform .2s, box-shadow .2s;
  }
  .ct-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,0.2); }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ct-info-grid { grid-template-columns: repeat(2, 1fr); }
    .ct-layout    { grid-template-columns: 1fr; }
  }
  @media (max-width: 640px) {
    .ct-wrap, .ct-wrap-sm { padding-left: 16px; padding-right: 16px; }
    .ct-info-grid  { grid-template-columns: 1fr; }
    .ct-form-grid  { grid-template-columns: 1fr; }
    .ct-card       { padding: 24px 18px; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const contactInfo = [
  { icon: FaMapMarkerAlt, title: "Our Location",  iconBg: "rgba(26,115,232,0.12)",  iconColor: "#1a73e8", lines: ["123 Healthcare Avenue,", "Medical District, Mumbai — 400001"] },
  { icon: FaPhoneAlt,     title: "Phone Numbers", iconBg: "rgba(34,197,94,0.12)",   iconColor: "#16a34a", lines: ["+91 123 456 7890 (General)", "+91 987 654 3210 (Emergency)"] },
  { icon: FaEnvelope,     title: "Email Address", iconBg: "rgba(139,92,246,0.12)",  iconColor: "#7c3aed", lines: ["info@medicareplus.com", "appointments@medicareplus.com"] },
  { icon: FaClock,        title: "Working Hours", iconBg: "rgba(249,115,22,0.12)",  iconColor: "#ea580c", lines: ["Mon – Sat: 8:00 AM – 10:00 PM", "Emergency: 24/7 Available"] },
];

const socials = [
  { Icon: FaFacebookF,  bg: "#1877f2", label: "Facebook" },
  { Icon: FaTwitter,    bg: "#1da1f2", label: "Twitter" },
  { Icon: FaInstagram,  bg: "linear-gradient(135deg,#f09433,#dc2743,#bc1888)", label: "Instagram" },
  { Icon: FaLinkedinIn, bg: "#0a66c2", label: "LinkedIn" },
  { Icon: FaWhatsapp,   bg: "#25d366", label: "WhatsApp" },
];

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent]  = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all required fields.");
      return;
    }
    setSent(true);
    setForm(emptyForm);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <style>{css}</style>
      <div className="ct-root">

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className="ct-hero">
          <div className="ct-hero-bg">
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1600" alt="Contact" />
          </div>
          <div className="ct-wrap">
            <div className="ct-hero-inner">
              <h1>Contact Us</h1>
              <p className="ct-hero-sub">We're here to help you 24/7</p>
              <p className="ct-hero-desc">
                Have questions? Need to reach us urgently? We're just a call, email,
                or message away. Get in touch with our helpful team.
              </p>
            </div>
          </div>
        </section>

        {/* ── INFO CARDS ────────────────────────────────────── */}
        <section className="ct-info-sec">
          <div className="ct-wrap">
            <div className="ct-info-grid">
              {contactInfo.map((info, i) => (
                <div key={i} className="ct-info-card">
                  <div className="ct-info-icon" style={{ background: info.iconBg, color: info.iconColor }}>
                    <info.icon />
                  </div>
                  <h3 className="ct-info-title">{info.title}</h3>
                  {info.lines.map((line, j) => (
                    <p key={j} className="ct-info-line"
                      style={line.includes("24/7") || line.includes("Emergency") ? { color: "#ef4444", fontWeight: 600 } : {}}>
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FORM + MAP ────────────────────────────────────── */}
        <section className="ct-main">
          <div className="ct-wrap">
            <div className="ct-layout">

              {/* Form */}
              <div className="ct-card">
                <h2 className="ct-card-title">
                  <FaPaperPlane style={{ color: "#1a73e8" }} /> Send Us a Message
                </h2>

                {sent && (
                  <div className="ct-success">
                    <FaCheckCircle style={{ fontSize: "1.1rem", flexShrink: 0 }} />
                    Message sent! We'll get back to you soon.
                  </div>
                )}

                <form onSubmit={submit}>
                  <div className="ct-form-grid">
                    <div>
                      <label className="ct-label">Full Name *</label>
                      <input className="ct-input" name="name" value={form.name} onChange={change} placeholder="Your name" />
                    </div>
                    <div>
                      <label className="ct-label">Email *</label>
                      <input className="ct-input" type="email" name="email" value={form.email} onChange={change} placeholder="you@email.com" />
                    </div>
                    <div>
                      <label className="ct-label">Phone</label>
                      <input className="ct-input" type="tel" name="phone" value={form.phone} onChange={change} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="ct-label">Subject</label>
                      <input className="ct-input" name="subject" value={form.subject} onChange={change} placeholder="How can we help?" />
                    </div>
                  </div>

                  <div style={{ marginBottom: 0 }}>
                    <label className="ct-label">Message *</label>
                    <textarea className="ct-textarea" name="message" value={form.message} onChange={change} rows={5} placeholder="Write your message here..." />
                  </div>

                  <button type="submit" className="ct-submit">
                    <FaPaperPlane style={{ fontSize: ".9rem" }} /> Send Message
                  </button>
                </form>
              </div>

              {/* Right column */}
              <div className="ct-right">

                {/* Map */}
                <div className="ct-map-card">
                  <iframe
                    title="Hospital Location"
                    src="https://maps.google.com/maps?q=mumbai+hospital&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                  />
                </div>

                {/* Quick Contact */}
                <div className="ct-quick-card">
                  <p className="ct-quick-title">Quick Contact</p>
                  {[
                    { icon: FaPhoneAlt,     label: "Emergency",    val: "+91 987 654 3210" },
                    { icon: FaEnvelope,     label: "Email",        val: "info@medicareplus.com" },
                    { icon: FaMapMarkerAlt, label: "Address",      val: "Mumbai — 400001, India" },
                    { icon: FaClock,        label: "Open Hours",   val: "Mon–Sat: 8AM – 10PM" },
                  ].map(({ icon: Icon, label, val }) => (
                    <div key={label} className="ct-quick-row">
                      <div className="ct-quick-icon"><Icon /></div>
                      <div className="ct-quick-text">
                        <strong>{label}</strong>{val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="ct-social-card">
                  <p className="ct-social-title">Follow Us on Social Media</p>
                  <div className="ct-socials">
                    {socials.map(({ Icon, bg, label }) => (
                      <a key={label} href="#" className="ct-social" style={{ background: bg }} aria-label={label}>
                        <Icon />
                      </a>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="ct-cta">
          <div className="ct-wrap-sm">
            <h2>Need Immediate Help?</h2>
            <p>Our emergency team is available 24/7 — don't hesitate to call</p>
            <a href="tel:+911234567890" className="ct-cta-btn">
              <FaPhoneAlt /> Call Now: +91 123 456 7890
            </a>
          </div>
        </section>

      </div>
    </>
  );
}