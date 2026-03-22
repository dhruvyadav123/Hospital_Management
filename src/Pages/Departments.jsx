import React from "react";
import { Link } from "react-router-dom";
import {
  FaHeartbeat, FaBrain, FaBone, FaChild, FaEye, FaLungs,
  FaFemale, FaTooth, FaStethoscope, FaAmbulance, FaMicroscope,
  FaUserMd, FaFlask, FaArrowRight,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

  .dp-root { font-family: 'DM Sans', sans-serif; }

  .dp-wrap {
    width: 100%; max-width: 1280px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }
  .dp-wrap-sm {
    width: 100%; max-width: 800px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }

  /* ── HERO ── */
  .dp-hero {
    position: relative; background: #0d1117;
    color: #fff; padding: 88px 0;
  }
  .dp-hero-bg { position: absolute; inset: 0; }
  .dp-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
  .dp-hero-bg::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(10,36,99,0.88), rgba(80,20,130,0.78));
  }
  .dp-hero-inner { position: relative; z-index: 1; max-width: 680px; }
  .dp-hero h1 {
    font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 900;
    margin: 0 0 14px; line-height: 1.15;
  }
  .dp-hero-sub  { font-size: clamp(1rem, 2vw, 1.2rem); color: #d1d5db; margin-bottom: 12px; }
  .dp-hero-desc { font-size: .98rem; color: #9ca3af; line-height: 1.75; }

  /* ── STATS ── */
  .dp-stats-sec { padding: 44px 0; background: #fff; border-bottom: 1px solid #e5e9f5; }
  .dp-stats {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 24px; text-align: center;
  }
  .dp-stat-num   { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; color: #1a73e8; margin-bottom: 5px; }
  .dp-stat-label { font-size: .9rem; color: #5a6a85; }

  /* ── DEPT SECTION ── */
  .dp-main { padding: 72px 0; background: #f8faff; }
  .dp-sec-head  { text-align: center; margin-bottom: 48px; }
  .dp-sec-title { font-size: clamp(1.7rem, 3vw, 2.5rem); font-weight: 800; color: #1a1a2e; margin: 0 0 12px; }
  .dp-sec-sub   { font-size: 1.05rem; color: #5a6a85; max-width: 580px; margin: 0 auto; line-height: 1.7; }

  /* ── GRID ── */
  .dp-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }

  /* ── DEPT CARD ── */
  .dp-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
    overflow: hidden;
    display: flex; flex-direction: column;
    transition: transform .3s, box-shadow .3s;
  }
  .dp-card:hover { transform: translateY(-6px); box-shadow: 0 18px 48px rgba(0,0,0,0.14); }

  .dp-card-img-wrap {
    position: relative; height: 188px; overflow: hidden; flex-shrink: 0;
  }
  .dp-card-img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform .5s;
  }
  .dp-card:hover .dp-card-img { transform: scale(1.07); }

  .dp-card-overlay {
    position: absolute; inset: 0; opacity: 0.58;
  }
  .dp-card-icon {
    position: absolute; bottom: 14px; left: 16px;
    color: #fff; font-size: 1.7rem;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  }
  .dp-card-badge {
    position: absolute; top: 12px; right: 12px;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(6px);
    padding: 4px 11px; border-radius: 20px;
    font-size: .78rem; font-weight: 600; color: #374151;
    display: flex; align-items: center; gap: 5px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .dp-card-body { padding: 22px 22px 24px; flex: 1; display: flex; flex-direction: column; }
  .dp-card-name { font-size: 1.1rem; font-weight: 800; color: #1a1a2e; margin-bottom: 8px; }
  .dp-card-desc { font-size: .88rem; color: #5a6a85; line-height: 1.7; margin-bottom: 14px; flex: 1; }

  .dp-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
  .dp-tag {
    font-size: .75rem; font-weight: 600;
    background: #eff6ff; color: #1a73e8;
    padding: 4px 10px; border-radius: 20px;
  }

  .dp-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%; padding: 11px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 12px;
    font-size: .93rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    text-decoration: none; cursor: pointer;
    transition: opacity .2s, transform .2s;
    box-shadow: 0 3px 14px rgba(26,115,232,0.28);
  }
  .dp-btn:hover { opacity: .9; transform: translateY(-1px); }

  /* ── CTA ── */
  .dp-cta {
    padding: 72px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; text-align: center;
  }
  .dp-cta h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; margin: 0 0 14px; }
  .dp-cta p  { font-size: 1.08rem; opacity: .88; margin-bottom: 32px; line-height: 1.7; }
  .dp-cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .dp-cta-btn-white {
    display: inline-flex; align-items: center; padding: 13px 32px;
    background: #fff; color: #1a73e8; border-radius: 50px;
    font-weight: 700; font-size: 1rem; text-decoration: none;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    transition: transform .2s, box-shadow .2s;
  }
  .dp-cta-btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
  .dp-cta-btn-outline {
    display: inline-flex; align-items: center; padding: 12px 30px;
    background: transparent; color: #fff;
    border: 2px solid rgba(255,255,255,0.75); border-radius: 50px;
    font-weight: 700; font-size: 1rem; text-decoration: none;
    transition: background .2s, color .2s;
  }
  .dp-cta-btn-outline:hover { background: #fff; color: #1a73e8; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .dp-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
  }
  @media (max-width: 768px) {
    .dp-stats { grid-template-columns: repeat(2, 1fr); gap: 16px; }
  }
  @media (max-width: 640px) {
    .dp-grid  { grid-template-columns: 1fr; gap: 20px; }
    .dp-wrap, .dp-wrap-sm { padding-left: 16px; padding-right: 16px; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const departments = [
  { name: "Cardiology",          icon: FaHeartbeat,   gradient: "linear-gradient(to top, #ef4444, #ec4899)",   doctors: 12, img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500",  desc: "Advanced heart care with state-of-the-art technology. Comprehensive cardiac diagnostics, interventional procedures, and rehabilitation.", features: ["ECG & Echo","Angiography","Heart Surgery","Cardiac Rehab"] },
  { name: "Neurology",           icon: FaBrain,       gradient: "linear-gradient(to top, #8b5cf6, #6366f1)",   doctors:  8, img: "https://images.unsplash.com/photo-1559757175-5700dde67548?w=500",  desc: "Comprehensive brain and nervous system treatments with cutting-edge diagnostics and advanced neurosurgery capabilities.",                  features: ["MRI & CT Scan","EEG","Stroke Care","Epilepsy Treatment"] },
  { name: "Orthopedics",         icon: FaBone,        gradient: "linear-gradient(to top, #3b82f6, #06b6d4)",   doctors: 10, img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500",  desc: "Complete bone, joint, and muscle care with advanced surgical techniques including robotic-assisted joint replacements.",                   features: ["Joint Replacement","Arthroscopy","Spine Surgery","Sports Medicine"] },
  { name: "Pediatrics",          icon: FaChild,       gradient: "linear-gradient(to top, #22c55e, #10b981)",   doctors:  9, img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=500",  desc: "Specialized care for children from newborns to adolescents in a child-friendly environment with expert pediatricians.",                    features: ["Vaccinations","Growth Monitoring","Neonatal Care","Child Psychology"] },
  { name: "Ophthalmology",       icon: FaEye,         gradient: "linear-gradient(to top, #14b8a6, #06b6d4)",   doctors:  6, img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500",  desc: "Comprehensive eye care including vision correction, cataract surgery, LASIK, and retina treatments.",                                      features: ["LASIK","Cataract Surgery","Glaucoma Care","Retina Treatment"] },
  { name: "Pulmonology",         icon: FaLungs,       gradient: "linear-gradient(to top, #0ea5e9, #3b82f6)",   doctors:  5, img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=500",  desc: "Specialized respiratory care for asthma, COPD, lung infections, and sleep disorders with advanced pulmonary function testing.",            features: ["PFT","Bronchoscopy","Asthma Care","Sleep Study"] },
  { name: "Gynecology",          icon: FaFemale,      gradient: "linear-gradient(to top, #ec4899, #f43f5e)",   doctors:  8, img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500",  desc: "Complete women's health services including maternity care, fertility treatments, and minimally invasive gynecological surgery.",             features: ["Pregnancy Care","Fertility Treatment","Laparoscopy","Menopause Care"] },
  { name: "Dental Care",         icon: FaTooth,       gradient: "linear-gradient(to top, #f59e0b, #f97316)",   doctors:  7, img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500",  desc: "Complete dental solutions including cleaning, whitening, implants, root canals, and cosmetic dentistry.",                                   features: ["Teeth Cleaning","Root Canal","Dental Implants","Braces"] },
  { name: "Dermatology",         icon: FaStethoscope, gradient: "linear-gradient(to top, #fb923c, #f87171)",   doctors:  5, img: "https://images.unsplash.com/photo-1620912189865-e3f8f6b75f8f?w=500",  desc: "Expert skin, hair, and nail care with advanced cosmetic treatments and laser therapy.",                                                    features: ["Skin Treatment","Laser Therapy","Hair Care","Cosmetic Procedures"] },
  { name: "Nephrology",          icon: FaFlask,       gradient: "linear-gradient(to top, #7c3aed, #6366f1)",   doctors:  4, img: "https://images.unsplash.com/photo-1581092335871-5c1e3b6fca1c?w=500",  desc: "Comprehensive kidney care including dialysis, transplant services, and management of chronic kidney disease.",                             features: ["Dialysis","Kidney Transplant","CKD Management","Hypertension Care"] },
  { name: "Emergency Care",      icon: FaAmbulance,   gradient: "linear-gradient(to top, #dc2626, #991b1b)",   doctors: 15, img: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=500",  desc: "24/7 emergency services with Level 1 trauma care, rapid response team, and fully equipped ambulances.",                                    features: ["24/7 Availability","Trauma Care","Critical Care","Ambulance Service"] },
  { name: "Diagnostic Services", icon: FaMicroscope,  gradient: "linear-gradient(to top, #6b7280, #374151)",   doctors:  6, img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500",  desc: "Advanced diagnostic facilities with latest imaging technology, laboratory tests, and pathology services.",                                 features: ["MRI & CT","X-Ray","Blood Tests","Pathology"] },
];

const stats = [
  { num: "30+",  label: "Specialties"     },
  { num: "200+", label: "Expert Doctors"  },
  { num: "500",  label: "Hospital Beds"   },
  { num: "24/7", label: "Emergency Care"  },
];

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Departments() {
  return (
    <>
      <style>{css}</style>
      <div className="dp-root">

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className="dp-hero">
          <div className="dp-hero-bg">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600" alt="Hospital departments" />
          </div>
          <div className="dp-wrap">
            <div className="dp-hero-inner">
              <h1>Our Departments</h1>
              <p className="dp-hero-sub">Comprehensive Care Across 30+ Specialties</p>
              <p className="dp-hero-desc">
                From cardiology to emergency care, our specialized departments are equipped
                with the latest technology and staffed by expert medical professionals.
              </p>
            </div>
          </div>
        </section>

        {/* ── STATS ─────────────────────────────────────────── */}
        <section className="dp-stats-sec">
          <div className="dp-wrap">
            <div className="dp-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="dp-stat-num">{s.num}</div>
                  <div className="dp-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DEPARTMENTS GRID ──────────────────────────────── */}
        <section className="dp-main">
          <div className="dp-wrap">
            <div className="dp-sec-head">
              <h2 className="dp-sec-title">Explore Our Departments</h2>
              <p className="dp-sec-sub">Each department is fully equipped with modern facilities and expert specialists</p>
            </div>

            <div className="dp-grid">
              {departments.map((dept) => {
                const Icon = dept.icon;
                return (
                  <div key={dept.name} className="dp-card">
                    {/* Image */}
                    <div className="dp-card-img-wrap">
                      <img src={dept.img} alt={dept.name} className="dp-card-img" />
                      <div className="dp-card-overlay" style={{ background: dept.gradient }} />
                      <div className="dp-card-icon"><Icon /></div>
                      <div className="dp-card-badge">
                        <FaUserMd style={{ color: "#1a73e8", fontSize: ".8rem" }} />
                        {dept.doctors} Doctors
                      </div>
                    </div>

                    {/* Body */}
                    <div className="dp-card-body">
                      <h3 className="dp-card-name">{dept.name}</h3>
                      <p className="dp-card-desc">{dept.desc}</p>
                      <div className="dp-tags">
                        {dept.features.map((f) => (
                          <span key={f} className="dp-tag">{f}</span>
                        ))}
                      </div>
                      <Link to="/appointments" className="dp-btn">
                        Book Appointment <FaArrowRight style={{ fontSize: ".8rem" }} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="dp-cta">
          <div className="dp-wrap-sm">
            <h2>Can't Find Your Specialty?</h2>
            <p>Contact us and we'll guide you to the right department</p>
            <div className="dp-cta-btns">
              <Link to="/contact" className="dp-cta-btn-white">Contact Us</Link>
              <Link to="/doctors" className="dp-cta-btn-outline">Find a Doctor</Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}