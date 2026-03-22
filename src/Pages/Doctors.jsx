import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar, FaUserMd, FaCalendarCheck, FaSearch, FaFilter,
  FaStethoscope, FaHeartbeat, FaBrain, FaBone, FaChild,
  FaTooth, FaEye, FaLungs, FaFemale, FaArrowRight, FaTimesCircle,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

  .dr-root { font-family: 'DM Sans', sans-serif; }

  .dr-wrap {
    width: 100%; max-width: 1280px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }
  .dr-wrap-sm {
    width: 100%; max-width: 760px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }

  /* ── HERO ── */
  .dr-hero {
    position: relative; background: #0d1117;
    color: #fff; padding: 88px 0;
  }
  .dr-hero-bg { position: absolute; inset: 0; }
  .dr-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
  .dr-hero-bg::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(10,36,99,0.88), rgba(80,20,130,0.78));
  }
  .dr-hero-inner { position: relative; z-index: 1; max-width: 680px; }
  .dr-hero h1 {
    font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 900;
    margin: 0 0 14px; line-height: 1.15;
  }
  .dr-hero-sub  { font-size: clamp(1rem, 2vw, 1.2rem); color: #d1d5db; margin-bottom: 12px; }
  .dr-hero-desc { font-size: .98rem; color: #9ca3af; line-height: 1.75; }

  /* ── STATS ── */
  .dr-stats-sec { padding: 44px 0; background: #fff; border-bottom: 1px solid #e5e9f5; }
  .dr-stats {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center;
  }
  .dr-stat-num   { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; color: #1a73e8; margin-bottom: 5px; }
  .dr-stat-label { font-size: .9rem; color: #5a6a85; }

  /* ── FILTER BAR ── */
  .dr-filter-bar {
    background: #fff;
    border-bottom: 1px solid #e5e9f5;
    padding: 16px 0;
    position: sticky; top: 70px; z-index: 40;
    box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  }
  .dr-filter-inner {
    display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
  }
  .dr-search-wrap { position: relative; flex: 1; min-width: 220px; }
  .dr-search-icon {
    position: absolute; left: 13px; top: 50%;
    transform: translateY(-50%); color: #9ca3af; font-size: .9rem; pointer-events: none;
  }
  .dr-search-input {
    width: 100%; padding: 11px 14px 11px 38px;
    border: 2px solid #e5e9f5; border-radius: 12px;
    font-size: .93rem; font-family: 'DM Sans', sans-serif;
    color: #1a1a2e; background: #f8faff; outline: none;
    transition: border .2s, box-shadow .2s;
    box-sizing: border-box;
  }
  .dr-search-input:focus { border-color: #1a73e8; box-shadow: 0 0 0 3px rgba(26,115,232,0.1); background: #fff; }
  .dr-search-input::placeholder { color: #c4c9d9; }

  .dr-sel-wrap { position: relative; }
  .dr-sel-wrap::after {
    content: '▾'; position: absolute;
    right: 13px; top: 50%; transform: translateY(-50%);
    color: #9ca3af; pointer-events: none; font-size: .82rem;
  }
  .dr-select {
    padding: 11px 36px 11px 38px; appearance: none;
    border: 2px solid #e5e9f5; border-radius: 12px;
    font-size: .93rem; font-family: 'DM Sans', sans-serif;
    color: #1a1a2e; background: #f8faff; outline: none; cursor: pointer;
    transition: border .2s; min-width: 190px;
  }
  .dr-select:focus { border-color: #1a73e8; }
  .dr-filter-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: #9ca3af; font-size: .85rem; pointer-events: none; }

  .dr-clear-btn {
    padding: 10px 18px; border: 2px solid #e5e9f5;
    border-radius: 12px; background: #fff;
    font-size: .88rem; font-weight: 600; color: #5a6a85;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    display: flex; align-items: center; gap: 6px;
    white-space: nowrap; transition: border .2s, color .2s;
  }
  .dr-clear-btn:hover { border-color: #ef4444; color: #ef4444; }

  /* dept chips */
  .dr-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
  .dr-chip {
    padding: 5px 14px; border-radius: 20px; border: 2px solid #e5e9f5;
    font-size: .8rem; font-weight: 600; color: #5a6a85; background: #f8faff;
    cursor: pointer; transition: all .2s;
  }
  .dr-chip:hover   { border-color: #1a73e8; color: #1a73e8; }
  .dr-chip.active  { background: #1a73e8; border-color: #1a73e8; color: #fff; }

  /* ── MAIN SECTION ── */
  .dr-main { padding: 64px 0; background: #f8faff; }
  .dr-main-head { text-align: center; margin-bottom: 36px; }
  .dr-main-title { font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; color: #1a1a2e; margin: 0 0 6px; }
  .dr-main-count { font-size: .95rem; color: #7a8aaa; }

  /* ── GRID ── */
  .dr-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;
  }

  /* ── DOCTOR CARD ── */
  .dr-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
    overflow: hidden; display: flex; flex-direction: column;
    transition: transform .3s, box-shadow .3s;
  }
  .dr-card:hover { transform: translateY(-6px); box-shadow: 0 18px 48px rgba(0,0,0,0.13); }

  .dr-card-img-wrap { position: relative; height: 220px; overflow: hidden; flex-shrink: 0; }
  .dr-card-img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
  .dr-card:hover .dr-card-img { transform: scale(1.07); }

  .dr-card-rating {
    position: absolute; top: 12px; right: 12px;
    background: rgba(255,255,255,0.93); backdrop-filter: blur(6px);
    padding: 4px 10px; border-radius: 20px;
    display: flex; align-items: center; gap: 5px;
    font-size: .82rem; font-weight: 700; color: #1a1a2e;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  .dr-card-dept-badge {
    position: absolute; bottom: 0; left: 0; right: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.65), transparent);
    padding: 28px 14px 12px;
  }
  .dr-dept-label {
    display: inline-flex; align-items: center; gap: 6px;
    color: #fff; font-size: .83rem; font-weight: 600;
  }

  .dr-card-body { padding: 18px 18px 20px; flex: 1; display: flex; flex-direction: column; }
  .dr-card-name  { font-size: 1rem; font-weight: 800; color: #1a1a2e; margin-bottom: 3px; }
  .dr-card-qual  { font-size: .78rem; color: #7a8aaa; margin-bottom: 4px; }
  .dr-card-exp   { font-size: .82rem; color: #1a73e8; font-weight: 700; margin-bottom: 8px; }
  .dr-card-bio   { font-size: .83rem; color: #5a6a85; line-height: 1.65; margin-bottom: 14px; flex: 1; }

  .dr-book-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%; padding: 10px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 12px;
    font-size: .88rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif; cursor: pointer;
    text-decoration: none;
    transition: opacity .2s, transform .2s;
    box-shadow: 0 3px 12px rgba(26,115,232,0.28);
  }
  .dr-book-btn:hover { opacity: .9; transform: translateY(-1px); }

  /* ── EMPTY STATE ── */
  .dr-empty {
    text-align: center; padding: 64px 0; color: #9ca3af;
  }
  .dr-empty-icon { font-size: 3.5rem; margin-bottom: 14px; color: #d1d5db; }
  .dr-empty h3   { font-size: 1.2rem; font-weight: 700; color: #5a6a85; margin-bottom: 8px; }
  .dr-empty p    { font-size: .93rem; margin-bottom: 16px; }
  .dr-empty-link {
    color: #1a73e8; font-weight: 700; cursor: pointer;
    background: none; border: none; font-size: .93rem;
    font-family: 'DM Sans', sans-serif; text-decoration: underline;
  }

  /* ── CTA ── */
  .dr-cta {
    padding: 72px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; text-align: center;
  }
  .dr-cta h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; margin: 0 0 12px; }
  .dr-cta p  { font-size: 1.05rem; opacity: .88; margin-bottom: 32px; line-height: 1.7; }
  .dr-cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .dr-cta-white {
    display: inline-flex; align-items: center; padding: 13px 32px;
    background: #fff; color: #1a73e8; border-radius: 50px;
    font-weight: 700; font-size: 1rem; text-decoration: none;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    transition: transform .2s, box-shadow .2s;
  }
  .dr-cta-white:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
  .dr-cta-outline {
    display: inline-flex; align-items: center; padding: 12px 30px;
    background: transparent; color: #fff;
    border: 2px solid rgba(255,255,255,0.75); border-radius: 50px;
    font-weight: 700; font-size: 1rem; text-decoration: none;
    transition: background .2s, color .2s;
  }
  .dr-cta-outline:hover { background: #fff; color: #1a73e8; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1200px) {
    .dr-grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 900px) {
    .dr-grid  { grid-template-columns: repeat(2, 1fr); }
    .dr-stats { grid-template-columns: repeat(2, 1fr); gap: 16px; }
  }
  @media (max-width: 600px) {
    .dr-grid         { grid-template-columns: 1fr; }
    .dr-filter-inner { flex-direction: column; }
    .dr-search-wrap  { min-width: 0; width: 100%; }
    .dr-select       { min-width: 0; width: 100%; }
    .dr-wrap, .dr-wrap-sm { padding-left: 16px; padding-right: 16px; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const doctors = [
  { id: 1, name: "Dr. Sarah Johnson",   dept: "Cardiology",    exp: 15, rating: 4.9, img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400", qualification: "MBBS, MD (Cardiology), DM",    bio: "Expert in interventional cardiology and heart failure management with 10,000+ procedures." },
  { id: 2, name: "Dr. Michael Chen",    dept: "Neurology",     exp: 12, rating: 4.8, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400", qualification: "MBBS, MD, DM (Neurology)",     bio: "Specialist in stroke management and epilepsy treatment with advanced neuroimaging expertise." },
  { id: 3, name: "Dr. Emily Rodriguez", dept: "Pediatrics",    exp: 10, rating: 4.9, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400", qualification: "MBBS, MD (Pediatrics)",         bio: "Passionate about child health and developmental pediatrics in a child-friendly approach." },
  { id: 4, name: "Dr. James Wilson",    dept: "Orthopedics",   exp: 18, rating: 4.7, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400", qualification: "MBBS, MS (Ortho), MCh",        bio: "Pioneer in robotic joint replacement and sports medicine rehabilitation." },
  { id: 5, name: "Dr. Priya Sharma",   dept: "Gynecology",    exp: 14, rating: 4.8, img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400", qualification: "MBBS, MD (OBG), DGO",          bio: "High-risk pregnancy and fertility specialist with laparoscopic surgery expertise." },
  { id: 6, name: "Dr. Rajiv Mehta",    dept: "Cardiology",    exp: 22, rating: 4.9, img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400", qualification: "MBBS, MD, DM, FACC",           bio: "Chief cardiologist with 22+ years and 12,000+ successful cardiac procedures." },
  { id: 7, name: "Dr. Kavita Singh",   dept: "Dermatology",   exp:  9, rating: 4.6, img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400",    qualification: "MBBS, MD (Dermatology)",       bio: "Expert in cosmetic dermatology, laser treatments, and skin rejuvenation therapies." },
  { id: 8, name: "Dr. Anil Kumar",     dept: "Ophthalmology", exp: 16, rating: 4.7, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400", qualification: "MBBS, MS (Ophthalmology)",     bio: "LASIK and cataract surgery specialist with 5,000+ successful eye procedures." },
  { id: 9, name: "Dr. Neha Kapoor",   dept: "Neurology",     exp: 11, rating: 4.7, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400", qualification: "MBBS, DM (Neurology)",         bio: "Specializes in headache disorders, epilepsy, and neurodegenerative diseases." },
  { id: 10, name: "Dr. Sanjay Reddy", dept: "Orthopedics",   exp: 13, rating: 4.8, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400", qualification: "MBBS, MS (Ortho)",             bio: "Spine surgery and trauma specialist with minimally invasive techniques." },
  { id: 11, name: "Dr. Anjali Mehta", dept: "Dental Care",   exp:  8, rating: 4.6, img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",    qualification: "BDS, MDS (Orthodontics)",      bio: "Orthodontics and cosmetic dentistry specialist focused on smile makeovers." },
  { id: 12, name: "Dr. Pooja Verma",  dept: "Pulmonology",   exp: 10, rating: 4.7, img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400", qualification: "MBBS, MD (Pulmonology)",       bio: "Respiratory medicine expert specializing in asthma, COPD, and sleep disorders." },
];

const deptIcons = {
  "Cardiology":    FaHeartbeat,
  "Neurology":     FaBrain,
  "Pediatrics":    FaChild,
  "Orthopedics":   FaBone,
  "Gynecology":    FaFemale,
  "Dermatology":   FaStethoscope,
  "Ophthalmology": FaEye,
  "Pulmonology":   FaLungs,
  "Dental Care":   FaTooth,
};

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Doctors() {
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  const allDepts = [...new Set(doctors.map((d) => d.dept))];

  const filtered = doctors.filter((d) => {
    const matchDept   = !filter || d.dept === filter;
    const matchSearch = !search ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.dept.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  const clearAll = () => { setFilter(""); setSearch(""); };

  return (
    <>
      <style>{css}</style>
      <div className="dr-root">

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className="dr-hero">
          <div className="dr-hero-bg">
            <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1600" alt="Doctors team" />
          </div>
          <div className="dr-wrap">
            <div className="dr-hero-inner">
              <h1>Our Expert Doctors</h1>
              <p className="dr-hero-sub">Meet the specialists dedicated to your health</p>
              <p className="dr-hero-desc">
                Our team of highly qualified doctors brings decades of combined experience
                across numerous specialties to provide you with the best healthcare.
              </p>
            </div>
          </div>
        </section>

        {/* ── STATS ─────────────────────────────────────────── */}
        <section className="dr-stats-sec">
          <div className="dr-wrap">
            <div className="dr-stats">
              {[
                { num: "200+", label: "Expert Doctors"   },
                { num: "30+",  label: "Specialties"      },
                { num: "15+",  label: "Avg. Experience"  },
                { num: "98%",  label: "Patient Satisfaction" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="dr-stat-num">{s.num}</div>
                  <div className="dr-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ────────────────────────────────────── */}
        <section className="dr-filter-bar">
          <div className="dr-wrap">
            <div className="dr-filter-inner">
              {/* Search */}
              <div className="dr-search-wrap">
                <FaSearch className="dr-search-icon" />
                <input
                  className="dr-search-input"
                  type="text"
                  placeholder="Search by name or specialty..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Select */}
              <div className="dr-sel-wrap">
                <FaFilter className="dr-filter-icon" />
                <select className="dr-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="">All Departments</option>
                  {allDepts.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              {/* Clear */}
              {(filter || search) && (
                <button className="dr-clear-btn" onClick={clearAll}>
                  <FaTimesCircle /> Clear
                </button>
              )}
            </div>

            {/* Dept chips */}
            <div className="dr-chips">
              <button className={`dr-chip ${!filter ? "active" : ""}`} onClick={() => setFilter("")}>All</button>
              {allDepts.map((d) => (
                <button key={d} className={`dr-chip ${filter === d ? "active" : ""}`} onClick={() => setFilter(filter === d ? "" : d)}>
                  {d}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── DOCTORS GRID ──────────────────────────────────── */}
        <section className="dr-main">
          <div className="dr-wrap">
            <div className="dr-main-head">
              <h2 className="dr-main-title">{filter || "All"} Specialists</h2>
              <p className="dr-main-count">{filtered.length} doctor{filtered.length !== 1 ? "s" : ""} found</p>
            </div>

            {filtered.length === 0 ? (
              <div className="dr-empty">
                <div className="dr-empty-icon"><FaUserMd /></div>
                <h3>No doctors found</h3>
                <p>No results matching your search criteria.</p>
                <button className="dr-empty-link" onClick={clearAll}>Clear filters</button>
              </div>
            ) : (
              <div className="dr-grid">
                {filtered.map((doc) => {
                  const Icon = deptIcons[doc.dept] || FaUserMd;
                  return (
                    <div key={doc.id} className="dr-card">
                      {/* Image */}
                      <div className="dr-card-img-wrap">
                        <img src={doc.img} alt={doc.name} className="dr-card-img" />
                        <div className="dr-card-rating">
                          <FaStar style={{ color: "#f59e0b" }} /> {doc.rating}
                        </div>
                        <div className="dr-card-dept-badge">
                          <span className="dr-dept-label"><Icon /> {doc.dept}</span>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="dr-card-body">
                        <h3 className="dr-card-name">{doc.name}</h3>
                        <p className="dr-card-qual">{doc.qualification}</p>
                        <p className="dr-card-exp">{doc.exp}+ years experience</p>
                        <p className="dr-card-bio">{doc.bio}</p>
                        <Link to="/appointments" className="dr-book-btn">
                          <FaCalendarCheck style={{ fontSize: ".85rem" }} /> Book Appointment
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="dr-cta">
          <div className="dr-wrap-sm">
            <h2>Need a Specialist Consultation?</h2>
            <p>Our experts are ready to help with your health concerns</p>
            <div className="dr-cta-btns">
              <Link to="/appointments" className="dr-cta-white">Book Appointment</Link>
              <Link to="/contact"      className="dr-cta-outline">Contact Us</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}