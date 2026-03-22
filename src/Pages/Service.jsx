import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStethoscope, FaHeartbeat, FaChild, FaTooth, FaBrain, FaBone,
  FaEye, FaLungs, FaFemale, FaMicroscope, FaAmbulance,
  FaCalendarCheck, FaPhoneAlt, FaClock, FaStar, FaArrowRight,
  FaCheckCircle, FaUserMd, FaProcedures, FaFilter,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  .sv-wrap {
    width: 100%;
    max-width: 1280px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 24px;
    padding-right: 24px;
    box-sizing: border-box;
  }
  .sv-wrap-md {
    width: 100%;
    max-width: 860px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 24px;
    padding-right: 24px;
    box-sizing: border-box;
  }
  .sv-sec { width: 100%; }

  .sv-stats   { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; text-align: center; }
  .sv-grid-3  { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .sv-grid-4  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  .sv-grid-2  { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
  .sv-why     { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; text-align: center; }

  @media (max-width: 1024px) {
    .sv-grid-3 { grid-template-columns: repeat(2, 1fr); }
    .sv-grid-4 { grid-template-columns: repeat(3, 1fr); }
    .sv-why    { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .sv-stats  { grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .sv-grid-3 { grid-template-columns: 1fr; }
    .sv-grid-4 { grid-template-columns: repeat(2, 1fr); }
    .sv-why    { grid-template-columns: repeat(2, 1fr); }
    .sv-grid-2 { grid-template-columns: 1fr; }
  }
  @media (max-width: 480px) {
    .sv-wrap, .sv-wrap-md { padding-left: 16px; padding-right: 16px; }
    .sv-stats  { grid-template-columns: repeat(2, 1fr); gap: 14px; }
    .sv-grid-4 { grid-template-columns: repeat(2, 1fr); }
    .sv-why    { grid-template-columns: 1fr; }
  }

  .sv-sec-head  { text-align: center; margin-bottom: 48px; }
  .sv-sec-title { font-size: clamp(1.7rem, 3vw, 2.5rem); font-weight: 800; color: #1a1a2e; margin: 0 0 12px; }
  .sv-sec-sub   { font-size: 1.05rem; color: #5a6a85; max-width: 600px; margin: 0 auto; line-height: 1.7; }

  .sv-card {
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow .25s, transform .25s;
    display: flex;
    flex-direction: column;
  }
  .sv-card:hover { box-shadow: 0 16px 40px rgba(0,0,0,0.14); transform: translateY(-5px); }

  .sv-spec-card {
    background: #f8faff;
    border-radius: 14px;
    padding: 16px 12px;
    text-align: center;
    cursor: pointer;
    transition: background .2s, transform .2s;
  }
  .sv-spec-card:hover { background: #eff6ff; transform: translateY(-3px); }

  .sv-icon-circle {
    width: 48px; height: 48px;
    background: #eff6ff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 12px;
    flex-shrink: 0;
  }
  .sv-icon-circle-lg {
    width: 64px; height: 64px;
    background: #eff6ff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
  }

  .sv-btns { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; }

  .sv-modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.55);
    z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    padding: 16px;
    overflow-y: auto;
  }
  .sv-modal {
    background: #fff;
    border-radius: 20px;
    width: 100%;
    max-width: 820px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 24px 64px rgba(0,0,0,0.25);
  }
  .sv-modal-close {
    position: absolute; top: 14px; right: 14px;
    width: 36px; height: 36px;
    background: #fff;
    border: none; border-radius: 50%;
    font-size: 1rem; font-weight: 700;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    transition: background .2s;
  }
  .sv-modal-close:hover { background: #f0f0f0; }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const services = [
  { id: 1,  title: "General Checkup",     icon: FaStethoscope, image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600",  price: "₹1,999",                duration: "1-2 hours",          rating: 4.8, doctors: ["Dr. Rajesh Kumar","Dr. Priya Singh"],       desc: "Comprehensive health checkup with full body analysis, blood tests, and preventive screening.",        longDesc: "Our general health checkup packages include complete blood work, vital signs monitoring, BMI analysis, and consultations with our experienced physicians. We offer customized packages based on age, gender, and medical history.",        features: ["Complete Blood Count","Blood Pressure Monitoring","BMI Analysis","ECG Test","Doctor Consultation","Personalized Health Report"] },
  { id: 2,  title: "Cardiology",           icon: FaHeartbeat,   image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600",  price: "₹5,000+",               duration: "Varies by procedure", rating: 4.9, doctors: ["Dr. Sarah Johnson","Dr. Amit Sharma"],       desc: "Advanced heart care including diagnostics, treatments, and surgical procedures.",                      longDesc: "Our cardiology department offers state-of-the-art cardiac care including non-invasive procedures, interventional cardiology, and cardiac surgery. We use the latest technology for accurate diagnosis and effective treatment.",           features: ["2D Echo","TMT","Angiography","Angioplasty","Heart Surgery","Cardiac Rehabilitation"] },
  { id: 3,  title: "Pediatrics",           icon: FaChild,       image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600",  price: "₹800+",                 duration: "30-60 mins",         rating: 4.9, doctors: ["Dr. Emily Rodriguez","Dr. Meera Gupta"],    desc: "Specialized care for children from newborns to adolescents with expert pediatricians.",                longDesc: "Our pediatric department provides comprehensive healthcare for children including vaccinations, growth monitoring, developmental assessments, and treatment of childhood illnesses in a child-friendly environment.",                       features: ["Vaccinations","Growth Monitoring","Developmental Assessment","Nutrition Counseling","Neonatal Care","Child Psychology"] },
  { id: 4,  title: "Dental Care",          icon: FaTooth,       image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600",  price: "₹500+",                 duration: "30-90 mins",         rating: 4.7, doctors: ["Dr. Anjali Mehta","Dr. Vikram Singh"],       desc: "Complete dental solutions including cleaning, whitening, implants, and surgeries.",                    longDesc: "Our dental clinic offers comprehensive oral healthcare services including preventive, restorative, and cosmetic dentistry. We use advanced equipment for painless procedures and excellent results.",                                      features: ["Teeth Cleaning","Root Canal","Dental Implants","Braces","Teeth Whitening","Oral Surgery"] },
  { id: 5,  title: "Neurology",            icon: FaBrain,       image: "https://images.unsplash.com/photo-1559757175-5700dde67548?w=600",     price: "₹3,000+",               duration: "Varies",             rating: 4.8, doctors: ["Dr. Michael Chen","Dr. Neha Kapoor"],        desc: "Advanced diagnosis and treatment for brain, spine, and nervous system disorders.",                     longDesc: "Our neurology department specializes in treating complex neurological conditions using cutting-edge diagnostic tools and treatment approaches including medical management and neurosurgery.",                                             features: ["MRI Scan","CT Scan","EEG","Stroke Management","Epilepsy Treatment","Parkinson's Care"] },
  { id: 6,  title: "Orthopedics",          icon: FaBone,        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",  price: "₹2,500+",               duration: "Varies",             rating: 4.8, doctors: ["Dr. James Wilson","Dr. Sanjay Reddy"],       desc: "Expert care for bones, joints, spine, and musculoskeletal conditions.",                                longDesc: "Our orthopedic department offers comprehensive care for all bone and joint conditions including trauma, sports injuries, joint replacements, and spine surgery with modern techniques.",                                                   features: ["Joint Replacement","Arthroscopy","Fracture Care","Spine Surgery","Sports Medicine","Physical Therapy"] },
  { id: 7,  title: "Ophthalmology",        icon: FaEye,         image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600",  price: "₹1,000+",               duration: "30-60 mins",         rating: 4.7, doctors: ["Dr. Kavita Sharma","Dr. Rakesh Jain"],       desc: "Comprehensive eye care including vision correction and advanced eye surgeries.",                        longDesc: "Our eye care center provides complete ophthalmology services including cataract surgery, LASIK, glaucoma treatment, and management of various eye conditions using modern technology.",                                                   features: ["Cataract Surgery","LASIK","Glaucoma Care","Retina Treatment","Pediatric Eye Care","Contact Lens"] },
  { id: 8,  title: "Pulmonology",          icon: FaLungs,       image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600",  price: "₹2,000+",               duration: "45-90 mins",         rating: 4.6, doctors: ["Dr. Anil Mehta","Dr. Pooja Verma"],          desc: "Specialized care for respiratory disorders and lung diseases.",                                        longDesc: "Our pulmonology department provides expert diagnosis and treatment for respiratory conditions including asthma, COPD, lung infections, and sleep disorders with advanced pulmonary function testing.",                                    features: ["PFT","Bronchoscopy","Asthma Care","COPD Management","Sleep Study","Chest Physiotherapy"] },
  { id: 9,  title: "Nephrology",           icon: FaFilter,      image: "https://images.unsplash.com/photo-1581092335871-5c1e3b6fca1c?w=600",  price: "₹3,000+",               duration: "Varies",             rating: 4.8, doctors: ["Dr. Rajiv Khanna","Dr. Sunita Reddy"],       desc: "Comprehensive kidney care including dialysis and transplant services.",                                longDesc: "Our nephrology department offers complete renal care including management of kidney diseases, dialysis services, and kidney transplantation with experienced nephrologists.",                                                             features: ["Dialysis","Kidney Transplant","Hypertension Management","Electrolyte Disorders","AKI Care","CKD Management"] },
  { id: 10, title: "Gynecology",           icon: FaFemale,      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600",  price: "₹1,500+",               duration: "45-90 mins",         rating: 4.9, doctors: ["Dr. Priya Sharma","Dr. Neha Gupta"],         desc: "Complete women's health services including maternity and reproductive care.",                          longDesc: "Our gynecology department provides comprehensive healthcare for women of all ages including pregnancy care, fertility treatments, and management of women's health issues.",                                                              features: ["Pregnancy Care","Fertility Treatment","Well-woman Exams","Menopause Care","Ultrasound","Laparoscopic Surgery"] },
  { id: 11, title: "Emergency Care",       icon: FaAmbulance,   image: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=600",  price: "Emergency rates apply", duration: "Immediate",          rating: 4.9, doctors: ["Emergency Team","Dr. Akash Singh"],          desc: "24/7 emergency services with rapid response and critical care team.",                                  longDesc: "Our emergency department operates 24/7 with trained emergency physicians and staff ready to handle all medical emergencies including trauma, cardiac emergencies, and critical conditions.",                                             features: ["24/7 Availability","Trauma Care","Cardiac Emergencies","Stroke Response","Critical Care","Ambulance Service"] },
  { id: 12, title: "Diagnostic Services",  icon: FaMicroscope,  image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600",  price: "Varies by test",        duration: "15-60 mins",         rating: 4.7, doctors: ["Dr. Rajat Verma","Dr. Meena Iyer"],          desc: "Advanced diagnostic facilities with accurate and quick results.",                                      longDesc: "Our diagnostic center is equipped with the latest technology for accurate and timely diagnosis including advanced imaging, laboratory tests, and pathology services.",                                                                   features: ["MRI","CT Scan","X-Ray","Ultrasound","Blood Tests","Pathology"] },
];

const specialties = [
  "Cardiology","Neurology","Orthopedics","Pediatrics",
  "Gynecology","Dermatology","Oncology","Psychiatry",
  "Urology","ENT","Gastroenterology","Endocrinology",
];

const whyUs = [
  { icon: FaUserMd,     title: "Expert Doctors",      desc: "Highly qualified specialists with years of experience" },
  { icon: FaMicroscope, title: "Advanced Technology", desc: "Latest medical equipment and diagnostic tools" },
  { icon: FaProcedures, title: "Quality Care",        desc: "Patient-first approach with personalized treatment" },
  { icon: FaAmbulance,  title: "24/7 Emergency",      desc: "Round-the-clock emergency services available" },
];

/* ─── COMPONENT ─────────────────────────────────────────────── */
const Service = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <style>{css}</style>

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="sv-sec" style={{ position: "relative", background: "#111827", color: "#fff", padding: "96px 0" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1600" alt="Medical Services"
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
        </div>
        <div className="sv-wrap" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 680 }}>
            <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 900, marginBottom: 14, marginTop: 0 }}>Our Medical Services</h1>
            <p style={{ fontSize: "clamp(1rem,2vw,1.2rem)", color: "#d1d5db", marginBottom: 14 }}>Comprehensive Healthcare Under One Roof</p>
            <p style={{ fontSize: "1.02rem", color: "#9ca3af", lineHeight: 1.75 }}>
              We offer a wide range of medical services with advanced technology, expert specialists, and
              compassionate care to ensure the best possible outcomes for our patients.
            </p>
          </div>
        </div>
      </section>

      {/* ── QUICK STATS ───────────────────────────────────────── */}
      <section className="sv-sec" style={{ padding: "52px 0", background: "#fff", borderBottom: "1px solid #e5e9f5" }}>
        <div className="sv-wrap">
          <div className="sv-stats">
            {[
              { num: "30+",  label: "Medical Specialties" },
              { num: "200+", label: "Expert Doctors" },
              { num: "24/7", label: "Emergency Service" },
              { num: "50K+", label: "Happy Patients" },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "#1a73e8", marginBottom: 6 }}>{s.num}</div>
                <div style={{ color: "#5a6a85", fontSize: ".95rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────── */}
      <section className="sv-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
        <div className="sv-wrap">
          <div className="sv-sec-head">
            <h2 className="sv-sec-title">Our Specialties</h2>
            <p className="sv-sec-sub">Explore our comprehensive range of medical services designed to meet all your healthcare needs</p>
          </div>
          <div className="sv-grid-3">
            {services.map((s) => (
              <div key={s.id} className="sv-card" onClick={() => setSelectedService(s)}>
                <div style={{ position: "relative", height: 192, flexShrink: 0 }}>
                  <img src={s.image} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", top: 12, right: 12, background: "#1a73e8", color: "#fff", padding: "4px 10px", borderRadius: 50, fontSize: ".82rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 5 }}>
                    <FaStar /> {s.rating}
                  </div>
                </div>
                <div style={{ padding: "20px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <s.icon style={{ fontSize: 22, color: "#1a73e8", flexShrink: 0 }} />
                    <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#1a1a2e", margin: 0 }}>{s.title}</h3>
                  </div>
                  <p style={{ color: "#5a6a85", fontSize: ".92rem", lineHeight: 1.65, marginBottom: 14, flex: 1 }}>{s.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: ".85rem", color: "#7a8aaa", marginBottom: 14 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><FaClock /> {s.duration}</span>
                    <span style={{ fontWeight: 700, color: "#1a73e8" }}>{s.price}</span>
                  </div>
                  <button
                    style={{ width: "100%", background: "linear-gradient(135deg,#1a73e8,#673ab7)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 0", fontWeight: 600, fontSize: ".93rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                    onClick={(e) => { e.stopPropagation(); setSelectedService(s); }}
                  >
                    View Details <FaArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECIALTIES LIST ──────────────────────────────────── */}
      <section className="sv-sec" style={{ padding: "72px 0", background: "#fff" }}>
        <div className="sv-wrap">
          <div className="sv-sec-head">
            <h2 className="sv-sec-title">Medical Specialties</h2>
            <p className="sv-sec-sub">Expert care across all major medical disciplines</p>
          </div>
          <div className="sv-grid-4">
            {specialties.map((sp, i) => (
              <div key={i} className="sv-spec-card">
                <div className="sv-icon-circle"><FaUserMd style={{ color: "#1a73e8", fontSize: 18 }} /></div>
                <p style={{ fontWeight: 600, color: "#1a1a2e", fontSize: ".93rem", margin: 0 }}>{sp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <section className="sv-sec" style={{ padding: "72px 0", background: "#f8faff" }}>
        <div className="sv-wrap">
          <div className="sv-sec-head">
            <h2 className="sv-sec-title">Why Choose Our Services?</h2>
            <p className="sv-sec-sub">We're committed to providing the highest quality healthcare</p>
          </div>
          <div className="sv-why">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <div className="sv-icon-circle-lg"><Icon style={{ fontSize: 26, color: "#1a73e8" }} /></div>
                <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#1a1a2e", marginBottom: 8 }}>{title}</h3>
                <p style={{ color: "#5a6a85", fontSize: ".92rem", lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="sv-sec" style={{ padding: "72px 0", background: "linear-gradient(135deg,#1a73e8,#673ab7)", color: "#fff" }}>
        <div className="sv-wrap-md" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 800, marginBottom: 14, marginTop: 0 }}>Need Immediate Medical Assistance?</h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.85)", marginBottom: 32, lineHeight: 1.7 }}>Our team is available 24/7 to provide emergency care and support</p>
          <div className="sv-btns">
            <Link to="/appointments" style={{ display: "inline-flex", alignItems: "center", padding: "13px 32px", background: "#fff", color: "#1a73e8", borderRadius: 50, fontWeight: 700, fontSize: "1rem", textDecoration: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}>
              Book Appointment
            </Link>
            <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", padding: "12px 30px", background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.75)", borderRadius: 50, fontWeight: 700, fontSize: "1rem", textDecoration: "none" }}>
              Emergency Contact
            </Link>
          </div>
        </div>
      </section>

      {/* ── MODAL ─────────────────────────────────────────────── */}
      {selectedService && (
        <div className="sv-modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="sv-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ position: "relative", height: 240, flexShrink: 0 }}>
              <img src={selectedService.image} alt={selectedService.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "20px 20px 0 0" }} />
              <button className="sv-modal-close" onClick={() => setSelectedService(null)}>✕</button>
            </div>
            <div style={{ padding: "28px 32px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <selectedService.icon style={{ fontSize: 28, color: "#1a73e8", flexShrink: 0 }} />
                <h2 style={{ fontSize: "clamp(1.3rem,3vw,1.8rem)", fontWeight: 800, color: "#1a1a2e", margin: 0 }}>{selectedService.title}</h2>
              </div>
              <p style={{ color: "#5a6a85", lineHeight: 1.75, marginBottom: 24, fontSize: "1rem" }}>{selectedService.longDesc}</p>
              <div className="sv-grid-2" style={{ marginBottom: 24 }}>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#1a1a2e", marginBottom: 12 }}>Key Features</h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {selectedService.features.map((f, i) => (
                      <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "#5a6a85", fontSize: ".92rem" }}>
                        <FaCheckCircle style={{ color: "#22c55e", flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#1a1a2e", marginBottom: 12 }}>Service Information</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, color: "#5a6a85", fontSize: ".92rem" }}>
                    {[
                      ["Price", selectedService.price],
                      ["Duration", selectedService.duration],
                      ["Rating", `${selectedService.rating}/5`],
                      ["Specialists", selectedService.doctors.join(", ")],
                    ].map(([k, v]) => (
                      <p key={k} style={{ margin: 0 }}><strong style={{ color: "#1a1a2e" }}>{k}:</strong> {v}</p>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <Link to="/appointments" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", background: "linear-gradient(135deg,#1a73e8,#673ab7)", color: "#fff", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: ".93rem" }}>
                  <FaCalendarCheck /> Book Appointment
                </Link>
                <Link to="/contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 22px", background: "transparent", color: "#1a73e8", border: "2px solid #1a73e8", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: ".93rem" }}>
                  <FaPhoneAlt /> Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Service;