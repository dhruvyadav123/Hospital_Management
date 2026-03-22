import React from "react";
import { Link } from "react-router-dom";
import {
  FaHospitalUser, FaStethoscope, FaAmbulance, FaMicroscope,
  FaHeartbeat, FaUserMd, FaAward, FaHandHoldingHeart,
  FaLaptopMedical, FaClock, FaQuoteLeft,
  FaTwitter, FaFacebook, FaLinkedin,
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
} from "react-icons/fa";

/* ─── DATA ─────────────────────────────────────────────────── */
const milestones = [
  { year: "1999", title: "Foundation",             description: "MediCare+ established with 50 beds" },
  { year: "2005", title: "Expansion",              description: "Added multi-speciality departments" },
  { year: "2012", title: "Research Center",        description: "Launched medical research facility" },
  { year: "2018", title: "Digital Transformation", description: "Implemented AI-powered diagnostics" },
  { year: "2024", title: "Global Recognition",     description: "Ranked among top 10 hospitals" },
];

const coreValues = [
  { icon: FaHeartbeat,        title: "Compassion", description: "Treating every patient with empathy and care" },
  { icon: FaAward,            title: "Excellence",  description: "Maintaining highest medical standards" },
  { icon: FaHandHoldingHeart, title: "Integrity",   description: "Ethical practices and transparency" },
  { icon: FaUserMd,           title: "Innovation",  description: "Adopting latest medical technologies" },
];

const leadership = [
  { name: "Dr. Rajiv Mehta",  role: "Chief Medical Officer",    experience: "30+ years", specialty: "Cardiothoracic Surgery",        img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400", bio: "Pioneer in minimally invasive cardiac surgery with over 10,000 successful surgeries" },
  { name: "Dr. Priya Sharma", role: "Director of Operations",   experience: "25+ years", specialty: "Healthcare Administration",      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400", bio: "Transformed hospital operations with patient-centric approach and efficiency" },
  { name: "Dr. Anil Kapoor",  role: "Head of Research",         experience: "20+ years", specialty: "Medical Research & Innovation",  img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400", bio: "Published over 200 research papers in international medical journals" },
  { name: "Dr. Sunita Reddy", role: "Chief of Nursing",         experience: "25+ years", specialty: "Critical Care Nursing",          img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400", bio: "Revolutionized nursing protocols and patient care standards" },
];

const facilities = [
  { icon: FaAmbulance,      title: "24/7 Emergency",       description: "Level 1 trauma center with rapid response team" },
  { icon: FaMicroscope,     title: "Advanced Labs",        description: "State-of-the-art diagnostic laboratories" },
  { icon: FaLaptopMedical,  title: "Digital Records",      description: "Paperless EHR system for seamless care" },
  { icon: FaHospitalUser,   title: "ICU & CCU",            description: "120-bed intensive care with modern equipment" },
  { icon: FaStethoscope,    title: "Operation Theatres",   description: "10 modular OTs with robotic surgery" },
  { icon: FaClock,          title: "Pharmacy",             description: "24/7 in-house pharmacy with all medicines" },
];

const accreditations = [
  { name: "NABH Accreditation",   year: "2015", logo: "🏥" },
  { name: "NABL Certified Labs",  year: "2016", logo: "🔬" },
  { name: "Green Hospital Award", year: "2019", logo: "🌿" },
  { name: "Patient Safety Award", year: "2022", logo: "🛡️" },
];

const testimonials = [
  { name: "Rajesh Kumar", role: "Cardiology Patient",  img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", text: "The care and attention I received at MediCare+ was exceptional. The doctors took time to explain everything and made me feel comfortable throughout my treatment." },
  { name: "Priya Sharma",  role: "Family Member",       img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100", text: "State-of-the-art facilities and compassionate staff. The entire team went above and beyond to ensure my mother's recovery was smooth and comfortable." },
  { name: "Amit Patel",    role: "Orthopedic Patient",  img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100", text: "Best hospital experience! The emergency team was quick and efficient. Their digital records system made follow-ups so convenient." },
];

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  .ab-wrap {
    width: 100%;
    max-width: 1280px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 24px;
    padding-right: 24px;
    box-sizing: border-box;
  }
  .ab-sec { width: 100%; }

  /* grids */
  .ab-grid-2   { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
  .ab-grid-3   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .ab-grid-4   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .ab-grid-2c  { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; align-items: center; }
  .ab-stats    { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; text-align: center; }

  @media (max-width: 1024px) {
    .ab-grid-4  { grid-template-columns: repeat(2, 1fr); }
    .ab-grid-3  { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .ab-grid-2  { grid-template-columns: 1fr; }
    .ab-grid-2c { grid-template-columns: 1fr; }
    .ab-grid-3  { grid-template-columns: 1fr; }
    .ab-grid-4  { grid-template-columns: repeat(2, 1fr); }
    .ab-stats   { grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .ab-timeline-item { flex-direction: column !important; align-items: center !important; }
    .ab-timeline-card { width: 90% !important; text-align: left !important; padding-left: 16px !important; padding-right: 16px !important; }
    .ab-timeline-line { display: none !important; }
    .ab-timeline-dot  { position: static !important; transform: none !important; margin: 8px auto !important; }
  }
  @media (max-width: 480px) {
    .ab-wrap    { padding-left: 16px; padding-right: 16px; }
    .ab-grid-4  { grid-template-columns: 1fr; }
    .ab-stats   { grid-template-columns: repeat(2, 1fr); }
  }

  /* section heading */
  .ab-sec-head  { text-align: center; margin-bottom: 48px; }
  .ab-sec-title { font-size: clamp(1.7rem, 3vw, 2.5rem); font-weight: 800; color: #1a1a2e; margin: 0 0 12px; }
  .ab-sec-sub   { font-size: 1.05rem; color: #5a6a85; max-width: 560px; margin: 0 auto; }

  /* card styles */
  .ab-card {
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    overflow: hidden;
    transition: box-shadow .25s, transform .25s;
  }
  .ab-card:hover { box-shadow: 0 12px 32px rgba(0,0,0,0.14); transform: translateY(-4px); }

  .ab-facility-card {
    background: #fff;
    border-radius: 16px;
    padding: 28px 24px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
    transition: box-shadow .25s, transform .25s;
  }
  .ab-facility-card:hover { box-shadow: 0 12px 32px rgba(0,0,0,0.12); transform: translateY(-4px); }

  .ab-accred-card {
    border: 2px solid #e5e9f5;
    border-radius: 16px;
    padding: 28px 16px;
    text-align: center;
    transition: border-color .25s, transform .25s;
  }
  .ab-accred-card:hover { border-color: #1a73e8; transform: translateY(-3px); }

  .ab-testi-card {
    background: #fff;
    border-radius: 16px;
    padding: 28px 24px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
    transition: box-shadow .25s;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .ab-testi-card:hover { box-shadow: 0 12px 32px rgba(0,0,0,0.12); }

  /* mission/vision cards */
  .ab-mv-card {
    background: #fff;
    border-radius: 16px;
    padding: 36px 32px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
  }
  .ab-icon-circle {
    width: 64px; height: 64px;
    background: #eff6ff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 20px;
    flex-shrink: 0;
  }

  /* timeline */
  .ab-timeline { position: relative; }
  .ab-timeline-line {
    position: absolute;
    left: 50%; top: 0; bottom: 0;
    width: 3px;
    background: #bfdbfe;
    transform: translateX(-50%);
  }
  .ab-timeline-item {
    display: flex;
    position: relative;
    margin-bottom: 48px;
  }
  .ab-timeline-item:last-child { margin-bottom: 0; }
  .ab-timeline-card {
    width: calc(50% - 28px);
    background: #fff;
    border-radius: 14px;
    padding: 24px 28px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  }
  .ab-timeline-dot {
    position: absolute;
    left: 50%;
    top: 24px;
    width: 16px; height: 16px;
    background: #1a73e8;
    border-radius: 50%;
    transform: translateX(-50%);
    z-index: 1;
    border: 3px solid #fff;
    box-shadow: 0 0 0 3px #bfdbfe;
  }
  .ab-tl-left  { margin-right: auto; text-align: right; padding-right: 28px; }
  .ab-tl-right { margin-left: auto;  text-align: left;  padding-left: 28px;  }

  /* hero btns */
  .ab-btns { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; }

  /* numbers section */
  .ab-num { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; margin-bottom: 8px; }
  .ab-num-label { font-size: .8rem; text-transform: uppercase; letter-spacing: 1px; opacity: .85; }

  /* story section image badge */
  .ab-story-badge {
    position: absolute;
    bottom: -20px; right: -20px;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff;
    padding: 16px 20px;
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(26,115,232,0.35);
    text-align: center;
  }

  /* contact info */
  .ab-contact-row { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
  .ab-social { display: flex; gap: 12px; margin-top: 24px; }
  .ab-social a {
    width: 38px; height: 38px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-size: .9rem;
    transition: transform .2s, opacity .2s;
  }
  .ab-social a:hover { transform: translateY(-2px); opacity: .85; }

  /* value card */
  .ab-value-card { text-align: center; padding: 8px 0; }
`;

/* ─── COMPONENT ─────────────────────────────────────────────── */
const About = () => (
  <>
    <style>{css}</style>

    {/* ── HERO ──────────────────────────────────────────────── */}
    <section className="ab-sec" style={{ position: "relative", background: "#111827", color: "#fff", padding: "96px 0" }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600" alt="Hospital" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
      </div>
      <div className="ab-wrap" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 680 }}>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: 16, marginTop: 0 }}>About MediCare+</h1>
          <p style={{ fontSize: "clamp(1rem,2vw,1.3rem)", color: "#d1d5db", marginBottom: 16 }}>Excellence in Healthcare Since 1999</p>
          <p style={{ fontSize: "1.05rem", color: "#9ca3af", lineHeight: 1.75 }}>
            We are a multi-speciality hospital committed to providing world-class healthcare
            with compassion, innovation, and integrity. Our team of expert doctors and
            advanced technology ensures the best possible outcomes for our patients.
          </p>
        </div>
      </div>
    </section>

    {/* ── OUR STORY ─────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-grid-2c">
          <div>
            <h2 className="ab-sec-title" style={{ textAlign: "left", marginBottom: 20 }}>Our Story</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "#5a6a85", lineHeight: 1.8, fontSize: "1.02rem" }}>
              <p>MediCare+ Hospital was founded in 1999 with a vision to transform healthcare delivery in India. What started as a 50-bed facility has now grown into a 500-bed multi-speciality hospital serving over 50,000 patients annually.</p>
              <p>Our journey has been marked by continuous innovation, expansion of services, and unwavering commitment to patient care. We've invested heavily in cutting-edge medical technology and attracted some of the finest medical talent from across the country.</p>
              <p>Today, we stand as a beacon of hope for patients seeking quality healthcare, offering comprehensive medical services across 30+ specialties with a patient-first approach that sets us apart.</p>
            </div>
          </div>
          <div style={{ position: "relative", paddingBottom: 24, paddingRight: 24 }}>
            <img src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600" alt="Hospital Interior" style={{ borderRadius: 16, width: "100%", objectFit: "cover", boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }} />
            <div className="ab-story-badge">
              <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>25+ Years</div>
              <div style={{ fontSize: ".85rem", opacity: .9 }}>of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── MISSION & VISION ──────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
      <div className="ab-wrap">
        <div className="ab-grid-2">
          <div className="ab-mv-card">
            <div className="ab-icon-circle"><FaHeartbeat style={{ fontSize: 28, color: "#1a73e8" }} /></div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a1a2e", marginBottom: 12 }}>Our Mission</h3>
            <p style={{ color: "#5a6a85", lineHeight: 1.8 }}>To deliver compassionate, high-quality healthcare that is accessible to all, leveraging advanced medical technology and evidence-based practices to improve patient outcomes and enhance quality of life.</p>
          </div>
          <div className="ab-mv-card">
            <div className="ab-icon-circle"><FaAward style={{ fontSize: 28, color: "#1a73e8" }} /></div>
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a1a2e", marginBottom: 12 }}>Our Vision</h3>
            <p style={{ color: "#5a6a85", lineHeight: 1.8 }}>To be the most trusted healthcare institution, setting new standards in medical excellence, research, and patient care, while contributing to a healthier society.</p>
          </div>
        </div>
      </div>
    </section>

    {/* ── CORE VALUES ───────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">Our Core Values</h2>
          <p className="ab-sec-sub">The principles that guide everything we do</p>
        </div>
        <div className="ab-grid-4">
          {coreValues.map((v, i) => (
            <div key={i} className="ab-value-card">
              <div className="ab-icon-circle" style={{ margin: "0 auto 16px" }}><v.icon style={{ fontSize: 28, color: "#1a73e8" }} /></div>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#1a1a2e", marginBottom: 8 }}>{v.title}</h3>
              <p style={{ color: "#5a6a85", fontSize: ".95rem", lineHeight: 1.6 }}>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── TIMELINE ──────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">Our Journey</h2>
          <p className="ab-sec-sub">Key milestones in our path to excellence</p>
        </div>
        <div className="ab-timeline">
          <div className="ab-timeline-line" />
          {milestones.map((m, i) => (
            <div key={i} className="ab-timeline-item">
              {i % 2 === 0 ? (
                <>
                  <div className="ab-timeline-card ab-tl-left">
                    <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "#1a73e8" }}>{m.year}</span>
                    <h3 style={{ fontWeight: 700, color: "#1a1a2e", margin: "6px 0 4px", fontSize: "1.1rem" }}>{m.title}</h3>
                    <p style={{ color: "#5a6a85", fontSize: ".95rem" }}>{m.description}</p>
                  </div>
                  <div className="ab-timeline-dot" />
                  <div style={{ width: "calc(50% - 28px)" }} />
                </>
              ) : (
                <>
                  <div style={{ width: "calc(50% - 28px)" }} />
                  <div className="ab-timeline-dot" />
                  <div className="ab-timeline-card ab-tl-right">
                    <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "#1a73e8" }}>{m.year}</span>
                    <h3 style={{ fontWeight: 700, color: "#1a1a2e", margin: "6px 0 4px", fontSize: "1.1rem" }}>{m.title}</h3>
                    <p style={{ color: "#5a6a85", fontSize: ".95rem" }}>{m.description}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── LEADERSHIP ────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">Leadership Team</h2>
          <p className="ab-sec-sub">Meet the visionaries guiding our hospital towards excellence</p>
        </div>
        <div className="ab-grid-4">
          {leadership.map((l, i) => (
            <div key={i} className="ab-card">
              <img src={l.img} alt={l.name} style={{ width: "100%", height: 220, objectFit: "cover" }} />
              <div style={{ padding: "20px 20px 24px" }}>
                <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#1a1a2e", marginBottom: 4 }}>{l.name}</h3>
                <p style={{ color: "#1a73e8", fontWeight: 600, fontSize: ".9rem", marginBottom: 4 }}>{l.role}</p>
                <p style={{ color: "#7a8aaa", fontSize: ".85rem", marginBottom: 4 }}>{l.experience} experience</p>
                <p style={{ color: "#5a6a85", fontSize: ".85rem", marginBottom: 8 }}>{l.specialty}</p>
                <p style={{ color: "#5a6a85", fontSize: ".85rem", lineHeight: 1.6 }}>{l.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── FACILITIES ────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">World-Class Facilities</h2>
          <p className="ab-sec-sub">State-of-the-art infrastructure for comprehensive care</p>
        </div>
        <div className="ab-grid-3">
          {facilities.map((f, i) => (
            <div key={i} className="ab-facility-card">
              <f.icon style={{ fontSize: 32, color: "#1a73e8", marginBottom: 14 }} />
              <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "#1a1a2e", marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "#5a6a85", lineHeight: 1.6, fontSize: ".95rem" }}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── ACCREDITATIONS ────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">Accreditations & Awards</h2>
          <p className="ab-sec-sub">Recognized for excellence in healthcare</p>
        </div>
        <div className="ab-grid-4">
          {accreditations.map((a, i) => (
            <div key={i} className="ab-accred-card">
              <div style={{ fontSize: "3rem", marginBottom: 12 }}>{a.logo}</div>
              <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#1a1a2e", marginBottom: 6 }}>{a.name}</h3>
              <p style={{ color: "#7a8aaa", fontSize: ".9rem" }}>Since {a.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── NUMBERS ───────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "64px 0", background: "linear-gradient(135deg, #1a73e8, #673ab7)", color: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-stats">
          {[
            { num: "50,000+", label: "Happy Patients"  },
            { num: "200+",    label: "Expert Doctors"  },
            { num: "30+",     label: "Specialities"    },
            { num: "98%",     label: "Success Rate"    },
          ].map((s, i) => (
            <div key={i}>
              <div className="ab-num">{s.num}</div>
              <div className="ab-num-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── TESTIMONIALS ──────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
      <div className="ab-wrap">
        <div className="ab-sec-head">
          <h2 className="ab-sec-title">What Our Patients Say</h2>
          <p className="ab-sec-sub">Real stories from those we've had the privilege to serve</p>
        </div>
        <div className="ab-grid-3">
          {testimonials.map((t, i) => (
            <div key={i} className="ab-testi-card">
              <FaQuoteLeft style={{ fontSize: 26, color: "#1a73e8" }} />
              <p style={{ color: "#5a6a85", lineHeight: 1.75, fontSize: ".98rem", flex: 1 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={t.img} alt={t.name} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
                <div>
                  <p style={{ fontWeight: 700, color: "#1a1a2e", fontSize: ".95rem", marginBottom: 2 }}>{t.name}</p>
                  <p style={{ color: "#7a8aaa", fontSize: ".82rem" }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ── CONTACT / VISIT ───────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#fff" }}>
      <div className="ab-wrap">
        <div className="ab-grid-2c">
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "#1a1a2e", marginBottom: 28, marginTop: 0 }}>Visit Us</h2>
            {[
              { icon: FaMapMarkerAlt, label: "Address",            lines: ["123 Healthcare Avenue, Medical District,", "Mumbai - 400001, India"] },
              { icon: FaPhoneAlt,     label: "Emergency Contact",  lines: ["+91 123 456 7890 (24/7 Available)", "+91 987 654 3210 (Ambulance)"] },
              { icon: FaEnvelope,     label: "Email",              lines: ["info@medicareplus.com", "appointments@medicareplus.com"] },
              { icon: FaClock,        label: "Visiting Hours",     lines: ["General Ward: 10:00 AM – 8:00 PM", "ICU: 11:00 AM – 12:00 PM & 5:00 PM – 6:00 PM"] },
            ].map(({ icon: Icon, label, lines }) => (
              <div key={label} className="ab-contact-row">
                <Icon style={{ color: "#1a73e8", fontSize: 20, marginTop: 3, flexShrink: 0 }} />
                <div>
                  <p style={{ fontWeight: 700, color: "#1a1a2e", marginBottom: 4, fontSize: ".95rem" }}>{label}</p>
                  {lines.map((l, i) => <p key={i} style={{ color: "#5a6a85", fontSize: ".9rem", marginBottom: 2 }}>{l}</p>)}
                </div>
              </div>
            ))}
            <div className="ab-social">
              <a href="#" style={{ background: "#1877f2" }}><FaFacebook /></a>
              <a href="#" style={{ background: "#1da1f2" }}><FaTwitter /></a>
              <a href="#" style={{ background: "#0a66c2" }}><FaLinkedin /></a>
            </div>
          </div>
          <div style={{ borderRadius: 16, overflow: "hidden", minHeight: 320 }}>
            <img src="https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?w=600" alt="Location" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>
      </div>
    </section>

    {/* ── CTA ───────────────────────────────────────────────── */}
    <section className="ab-sec" style={{ padding: "72px 0", background: "#f0f6ff" }}>
      <div className="ab-wrap">
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.3rem)", fontWeight: 800, color: "#1a1a2e", marginBottom: 14, marginTop: 0 }}>Ready to Experience Quality Healthcare?</h2>
          <p style={{ color: "#5a6a85", fontSize: "1.05rem", marginBottom: 32, lineHeight: 1.7 }}>Schedule an appointment with our expert doctors today</p>
          <div className="ab-btns">
            <Link to="/appointments" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 32px", background: "linear-gradient(135deg,#1a73e8,#673ab7)", color: "#fff", borderRadius: 50, fontWeight: 700, fontSize: "1rem", textDecoration: "none", boxShadow: "0 4px 20px rgba(26,115,232,0.35)", transition: "transform .2s" }}>
              Book Appointment
            </Link>
            <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 30px", background: "transparent", color: "#1a73e8", border: "2px solid #1a73e8", borderRadius: 50, fontWeight: 700, fontSize: "1rem", textDecoration: "none", transition: "background .2s" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default About;