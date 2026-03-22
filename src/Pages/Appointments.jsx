import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck, FaClock, FaUserMd, FaEnvelope, FaUser,
  FaPhoneAlt, FaCheckCircle, FaCalendarAlt, FaHospital,
  FaNotesMedical, FaTrashAlt,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

  .ap-root { font-family: 'DM Sans', sans-serif; }

  .ap-wrap {
    width: 100%; max-width: 1280px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }
  .ap-wrap-sm {
    width: 100%; max-width: 900px;
    margin: 0 auto;
    padding-left: 24px; padding-right: 24px;
    box-sizing: border-box;
  }

  /* ── HERO ── */
  .ap-hero {
    position: relative; background: #0d1117;
    color: #fff; padding: 88px 0;
  }
  .ap-hero-bg {
    position: absolute; inset: 0;
  }
  .ap-hero-bg img { width: 100%; height: 100%; object-fit: cover; opacity: 0.25; }
  .ap-hero-bg::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(10,36,99,0.85), rgba(80,20,130,0.75));
  }
  .ap-hero-inner { position: relative; z-index: 1; max-width: 680px; }
  .ap-hero h1 {
    font-size: clamp(2rem,5vw,3.4rem); font-weight: 900;
    margin: 0 0 14px; line-height: 1.15;
  }
  .ap-hero-sub {
    font-size: clamp(1rem,2vw,1.2rem); color: #d1d5db; margin-bottom: 12px;
  }
  .ap-hero-desc { font-size: .98rem; color: #9ca3af; line-height: 1.75; }

  /* ── INFO STRIP ── */
  .ap-strip {
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    padding: 18px 0;
  }
  .ap-strip-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 12px; text-align: center;
  }
  .ap-strip-item {
    display: flex; align-items: center; justify-content: center;
    gap: 9px; color: #fff; font-size: .92rem; font-weight: 500;
  }

  /* ── MAIN SECTION ── */
  .ap-main { padding: 64px 0; background: #f8faff; }
  .ap-layout {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 28px;
    align-items: start;
  }

  /* ── FORM CARD ── */
  .ap-card {
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 4px 28px rgba(0,0,0,0.08);
    padding: 36px 36px 32px;
  }
  .ap-card-title {
    display: flex; align-items: center; gap: 10px;
    font-size: 1.35rem; font-weight: 800; color: #1a1a2e;
    margin: 0 0 28px;
  }

  /* success alert */
  .ap-success {
    display: flex; align-items: center; gap: 12px;
    background: #f0fdf4; border: 1.5px solid #86efac;
    border-radius: 12px; padding: 14px 18px;
    margin-bottom: 24px; color: #166534; font-size: .93rem; font-weight: 600;
    animation: ap-pop .35s ease;
  }
  @keyframes ap-pop { from{opacity:0;transform:scale(.97)} to{opacity:1;transform:scale(1)} }

  /* form grid */
  .ap-form-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 18px;
    margin-bottom: 18px;
  }

  /* label */
  .ap-label {
    display: block; font-size: .82rem; font-weight: 700;
    color: #374151; margin-bottom: 7px; letter-spacing: .3px;
  }
  .ap-label-icon { color: #1a73e8; margin-right: 5px; vertical-align: middle; }

  /* input / select / textarea */
  .ap-input, .ap-select, .ap-textarea {
    width: 100%; padding: 11px 14px;
    border: 2px solid #e5e9f5; border-radius: 12px;
    font-size: .93rem; font-family: 'DM Sans', sans-serif;
    color: #1a1a2e; background: #f8faff; outline: none;
    transition: border .2s, box-shadow .2s, background .2s;
    box-sizing: border-box;
  }
  .ap-input:focus, .ap-select:focus, .ap-textarea:focus {
    border-color: #1a73e8; background: #fff;
    box-shadow: 0 0 0 3px rgba(26,115,232,0.1);
  }
  .ap-input::placeholder, .ap-textarea::placeholder { color: #c4c9d9; }
  .ap-select { appearance: none; cursor: pointer; }
  .ap-textarea { resize: none; }

  /* select wrapper */
  .ap-sel-wrap { position: relative; }
  .ap-sel-wrap::after {
    content: '▾'; position: absolute;
    right: 14px; top: 50%; transform: translateY(-50%);
    color: #9ca3af; pointer-events: none; font-size: .85rem;
  }

  /* time slots grid */
  .ap-slots {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
    margin-bottom: 18px;
  }
  .ap-slot {
    padding: 9px 4px; border: 2px solid #e5e9f5; border-radius: 10px;
    font-size: .82rem; font-weight: 600; color: #5a6a85;
    background: #f8faff; cursor: pointer; text-align: center;
    transition: all .2s; font-family: 'DM Sans', sans-serif;
  }
  .ap-slot:hover { border-color: #1a73e8; color: #1a73e8; background: #eff6ff; }
  .ap-slot.selected { border-color: #1a73e8; background: #1a73e8; color: #fff; }

  /* form buttons */
  .ap-btns { display: flex; gap: 12px; margin-top: 8px; }
  .ap-btn-submit {
    flex: 1; padding: 13px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 12px;
    font-size: 1rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif; cursor: pointer;
    box-shadow: 0 4px 20px rgba(26,115,232,0.3);
    transition: opacity .2s, transform .2s;
  }
  .ap-btn-submit:hover { opacity: .9; transform: translateY(-1px); }
  .ap-btn-reset {
    padding: 13px 22px;
    border: 2px solid #e5e9f5; border-radius: 12px;
    background: #fff; color: #5a6a85;
    font-size: .93rem; font-weight: 600;
    font-family: 'DM Sans', sans-serif; cursor: pointer;
    transition: border .2s, background .2s;
  }
  .ap-btn-reset:hover { border-color: #9ca3af; background: #f8faff; }

  /* ── SIDEBAR ── */
  .ap-sidebar {
    background: #fff; border-radius: 20px;
    box-shadow: 0 4px 28px rgba(0,0,0,0.08);
    padding: 28px 24px;
    position: sticky; top: 90px;
  }
  .ap-sidebar-title {
    display: flex; align-items: center; gap: 9px;
    font-size: 1.1rem; font-weight: 800; color: #1a1a2e;
    margin: 0 0 20px; padding-bottom: 14px;
    border-bottom: 2px solid #f0f4ff;
  }
  .ap-booking-list { max-height: 520px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
  .ap-booking-list::-webkit-scrollbar { width: 4px; }
  .ap-booking-list::-webkit-scrollbar-track { background: #f0f4ff; border-radius: 4px; }
  .ap-booking-list::-webkit-scrollbar-thumb { background: #c4cfdf; border-radius: 4px; }

  .ap-empty {
    text-align: center; padding: 32px 0; color: #9ca3af;
  }
  .ap-empty-icon { font-size: 2.5rem; margin-bottom: 10px; }
  .ap-empty p { font-size: .88rem; line-height: 1.6; }

  .ap-booking-item {
    border: 2px solid #f0f4ff; border-radius: 14px;
    padding: 14px 16px;
    transition: border-color .2s;
  }
  .ap-booking-item:hover { border-color: #c7d7fb; }
  .ap-booking-top {
    display: flex; align-items: flex-start; justify-content: space-between;
    gap: 8px; margin-bottom: 8px;
  }
  .ap-booking-name { font-weight: 700; color: #1a1a2e; font-size: .93rem; }
  .ap-booking-dept {
    font-size: .75rem; background: #eff6ff; color: #1a73e8;
    padding: 3px 9px; border-radius: 20px; font-weight: 600;
    white-space: nowrap; flex-shrink: 0;
  }
  .ap-booking-info { font-size: .8rem; color: #7a8aaa; display: flex; flex-direction: column; gap: 3px; }
  .ap-booking-del {
    background: none; border: none; cursor: pointer;
    color: #d1d5db; font-size: .8rem; padding: 2px;
    transition: color .2s; flex-shrink: 0; margin-top: 2px;
  }
  .ap-booking-del:hover { color: #ef4444; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .ap-layout { grid-template-columns: 1fr; }
    .ap-sidebar { position: static; }
    .ap-slots   { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 768px) {
    .ap-card    { padding: 24px 20px; }
    .ap-form-grid { grid-template-columns: 1fr; gap: 14px; }
    .ap-strip-grid { grid-template-columns: 1fr; gap: 8px; }
    .ap-slots   { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 480px) {
    .ap-wrap, .ap-wrap-sm { padding-left: 16px; padding-right: 16px; }
    .ap-slots   { grid-template-columns: repeat(2, 1fr); }
    .ap-btns    { flex-direction: column; }
    .ap-btn-reset { text-align: center; }
  }
`;

/* ─── DATA ─────────────────────────────────────────────────── */
const departmentsList = [
  "Cardiology","Neurology","Orthopedics","Pediatrics","Dermatology",
  "Ophthalmology","Gynecology","Pulmonology","Nephrology",
  "Dental Care","Emergency Care","General Medicine",
];

const timeSlots = [
  "09:00 AM","09:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","02:00 PM","02:30 PM",
  "03:00 PM","03:30 PM","04:00 PM","04:30 PM",
];

const emptyForm = { name:"", email:"", phone:"", dept:"", date:"", message:"" };

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Appointments() {
  const [form, setForm]           = useState(emptyForm);
  const [selectedTime, setTime]   = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookings, setBookings]   = useState(() =>
    JSON.parse(localStorage.getItem("bookings") || "[]")
  );

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.dept || !form.date || !selectedTime) {
      alert("Please fill all required fields and select a time slot.");
      return;
    }
    const payload = { ...form, time: selectedTime, id: Date.now() };
    const updated = [payload, ...bookings];
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm(emptyForm);
    setTime("");
  };

  const deleteBooking = (id) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  return (
    <>
      <style>{css}</style>
      <div className="ap-root">

        {/* ── HERO ──────────────────────────────────────────── */}
        <section className="ap-hero">
          <div className="ap-hero-bg">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600" alt="Hospital" />
          </div>
          <div className="ap-wrap">
            <div className="ap-hero-inner">
              <h1>Book an Appointment</h1>
              <p className="ap-hero-sub">Schedule your visit with our expert doctors</p>
              <p className="ap-hero-desc">
                Fast, easy, and convenient appointment booking. Choose your department,
                pick a time slot, and we'll take care of the rest.
              </p>
            </div>
          </div>
        </section>

        {/* ── INFO STRIP ────────────────────────────────────── */}
        <section className="ap-strip">
          <div className="ap-wrap">
            <div className="ap-strip-grid">
              <div className="ap-strip-item"><FaClock /> Mon – Sat: 8 AM – 10 PM</div>
              <div className="ap-strip-item"><FaPhoneAlt /> Emergency: +91 123 456 7890</div>
              <div className="ap-strip-item"><FaCalendarCheck /> Online Booking 24/7</div>
            </div>
          </div>
        </section>

        {/* ── MAIN ──────────────────────────────────────────── */}
        <section className="ap-main">
          <div className="ap-wrap">
            <div className="ap-layout">

              {/* ── FORM ──────────────────────────────────── */}
              <div className="ap-card">
                <h2 className="ap-card-title">
                  <FaCalendarAlt style={{ color: "#1a73e8" }} /> Schedule Appointment
                </h2>

                {submitted && (
                  <div className="ap-success">
                    <FaCheckCircle style={{ fontSize: "1.2rem", flexShrink: 0 }} />
                    Appointment booked successfully! We'll contact you shortly.
                  </div>
                )}

                <form onSubmit={submit}>
                  {/* Row 1 — Name, Email */}
                  <div className="ap-form-grid">
                    <div>
                      <label className="ap-label">
                        <FaUser className="ap-label-icon" />Full Name *
                      </label>
                      <input className="ap-input" name="name" value={form.name} onChange={change} placeholder="Enter your full name" />
                    </div>
                    <div>
                      <label className="ap-label">
                        <FaEnvelope className="ap-label-icon" />Email *
                      </label>
                      <input className="ap-input" type="email" name="email" value={form.email} onChange={change} placeholder="you@email.com" />
                    </div>

                    {/* Row 2 — Phone, Dept */}
                    <div>
                      <label className="ap-label">
                        <FaPhoneAlt className="ap-label-icon" />Phone *
                      </label>
                      <input className="ap-input" type="tel" name="phone" value={form.phone} onChange={change} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="ap-label">
                        <FaHospital className="ap-label-icon" />Department *
                      </label>
                      <div className="ap-sel-wrap">
                        <select className="ap-select" name="dept" value={form.dept} onChange={change}>
                          <option value="">Select Department</option>
                          {departmentsList.map((d) => <option key={d} value={d}>{d}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Row 3 — Date full-width */}
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label className="ap-label">
                        <FaCalendarAlt className="ap-label-icon" />Preferred Date *
                      </label>
                      <input className="ap-input" type="date" name="date" value={form.date} onChange={change}
                        min={new Date().toISOString().split("T")[0]} style={{ maxWidth: 260 }} />
                    </div>
                  </div>

                  {/* Time Slots */}
                  <label className="ap-label" style={{ marginBottom: 10 }}>
                    <FaClock className="ap-label-icon" />Select Time Slot *
                  </label>
                  <div className="ap-slots">
                    {timeSlots.map((t) => (
                      <button key={t} type="button"
                        className={`ap-slot ${selectedTime === t ? "selected" : ""}`}
                        onClick={() => setTime(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {/* Notes */}
                  <div style={{ marginBottom: 22 }}>
                    <label className="ap-label">
                      <FaNotesMedical className="ap-label-icon" />Additional Notes
                    </label>
                    <textarea className="ap-textarea" name="message" value={form.message} onChange={change}
                      rows={3} placeholder="Any symptoms, concerns, or special requirements..." />
                  </div>

                  <div className="ap-btns">
                    <button type="submit" className="ap-btn-submit">📅 Book Appointment</button>
                    <button type="button" className="ap-btn-reset"
                      onClick={() => { setForm(emptyForm); setTime(""); }}>
                      Reset
                    </button>
                  </div>
                </form>
              </div>

              {/* ── SIDEBAR ───────────────────────────────── */}
              <div className="ap-sidebar">
                <h3 className="ap-sidebar-title">
                  <FaCheckCircle style={{ color: "#22c55e" }} /> Your Bookings
                  {bookings.length > 0 && (
                    <span style={{ marginLeft: "auto", background: "#1a73e8", color: "#fff", fontSize: ".72rem", fontWeight: 700, padding: "2px 9px", borderRadius: 20 }}>
                      {bookings.length}
                    </span>
                  )}
                </h3>

                <div className="ap-booking-list">
                  {bookings.length === 0 ? (
                    <div className="ap-empty">
                      <div className="ap-empty-icon">📅</div>
                      <p>No bookings yet.<br />Schedule your first appointment!</p>
                    </div>
                  ) : (
                    bookings.map((b) => (
                      <div key={b.id} className="ap-booking-item">
                        <div className="ap-booking-top">
                          <div>
                            <div className="ap-booking-name">{b.name}</div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span className="ap-booking-dept">{b.dept}</span>
                            <button className="ap-booking-del" onClick={() => deleteBooking(b.id)} title="Delete">
                              <FaTrashAlt />
                            </button>
                          </div>
                        </div>
                        <div className="ap-booking-info">
                          <span>📅 {b.date} &nbsp;⏰ {b.time}</span>
                          <span>📧 {b.email}</span>
                          {b.phone && <span>📱 {b.phone}</span>}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {bookings.length > 0 && (
                  <button
                    onClick={() => { setBookings([]); localStorage.removeItem("bookings"); }}
                    style={{ width: "100%", marginTop: 16, padding: "9px 0", border: "2px solid #fee2e2", borderRadius: 10, background: "#fff5f5", color: "#ef4444", fontSize: ".82rem", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "background .2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#fee2e2"}
                    onMouseLeave={e => e.currentTarget.style.background = "#fff5f5"}
                  >
                    🗑 Clear All Bookings
                  </button>
                )}
              </div>

            </div>
          </div>
        </section>

      </div>
    </>
  );
}