import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash,
  FaGoogle, FaFacebookF, FaApple, FaCheckCircle,
  FaHeartbeat, FaShieldAlt, FaUserMd,
} from "react-icons/fa";

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@700;800&display=swap');

  .lg-root {
    min-height: 100vh;
    display: flex;
    font-family: 'DM Sans', sans-serif;
    background: #0d1117;
  }

  /* LEFT PANEL */
  .lg-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 48px 56px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(145deg, #0a2463 0%, #1a1060 50%, #3d0a6b 100%);
  }
  .lg-left::before {
    content: '';
    position: absolute; inset: 0;
    background: url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200') center/cover;
    opacity: 0.07;
  }
  .lg-blob1 {
    position: absolute; top: -80px; left: -80px;
    width: 320px; height: 320px;
    background: radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%);
    border-radius: 50%; pointer-events: none;
  }
  .lg-blob2 {
    position: absolute; bottom: -60px; right: -60px;
    width: 280px; height: 280px;
    background: radial-gradient(circle, rgba(139,92,246,0.3), transparent 70%);
    border-radius: 50%; pointer-events: none;
  }
  .lg-left-inner { position: relative; z-index: 1; }

  .lg-brand {
    display: inline-flex; align-items: center; gap: 12px;
    text-decoration: none; margin-bottom: 52px;
  }
  .lg-brand-icon {
    width: 46px; height: 46px;
    background: rgba(255,255,255,0.15);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.2);
  }
  .lg-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.7rem; font-weight: 800;
    color: #fff; letter-spacing: -0.5px;
  }
  .lg-brand-name span { color: #fbbf24; }

  .lg-tagline {
    font-size: clamp(1.8rem, 2.5vw, 2.6rem);
    font-weight: 800; color: #fff;
    line-height: 1.2; margin-bottom: 20px;
  }
  .lg-tagline em {
    font-style: normal;
    background: linear-gradient(90deg, #60a5fa, #c084fc);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .lg-desc { color: rgba(255,255,255,0.65); font-size: 1rem; line-height: 1.75; margin-bottom: 40px; }

  .lg-features { display: flex; flex-direction: column; gap: 16px; }
  .lg-feature {
    display: flex; align-items: center; gap: 14px;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 14px; padding: 14px 18px;
    backdrop-filter: blur(6px);
    transition: background .2s;
  }
  .lg-feature:hover { background: rgba(255,255,255,0.11); }
  .lg-feat-icon {
    width: 38px; height: 38px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
  }
  .lg-feat-label { color: rgba(255,255,255,0.9); font-size: .93rem; font-weight: 500; }
  .lg-feat-sub   { color: rgba(255,255,255,0.45); font-size: .8rem; margin-top: 2px; }

  .lg-dots {
    display: flex; gap: 8px; margin-top: 48px;
  }
  .lg-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: rgba(255,255,255,0.25);
  }
  .lg-dot.active { background: #60a5fa; width: 24px; border-radius: 4px; }

  /* RIGHT PANEL */
  .lg-right {
    width: 480px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 48px 44px;
    background: #fff;
    overflow-y: auto;
  }

  .lg-title   { font-size: 1.75rem; font-weight: 800; color: #1a1a2e; margin: 0 0 6px; }
  .lg-subtitle{ font-size: .95rem; color: #7a8aaa; margin: 0 0 32px; }

  /* Toggle */
  .lg-toggle {
    display: flex; background: #f0f4ff;
    border-radius: 12px; padding: 4px; margin-bottom: 28px;
    gap: 4px;
  }
  .lg-toggle-btn {
    flex: 1; padding: 10px 0;
    border: none; border-radius: 9px;
    font-size: .92rem; font-weight: 600;
    cursor: pointer; transition: all .25s;
    font-family: 'DM Sans', sans-serif;
    background: transparent; color: #7a8aaa;
  }
  .lg-toggle-btn.active {
    background: #fff;
    color: #1a73e8;
    box-shadow: 0 2px 12px rgba(26,115,232,0.15);
  }

  /* Input group */
  .lg-field { margin-bottom: 18px; }
  .lg-label { display: block; font-size: .85rem; font-weight: 600; color: #374151; margin-bottom: 7px; }
  .lg-input-wrap { position: relative; }
  .lg-input-icon {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%);
    color: #9ca3af; font-size: .9rem; pointer-events: none;
  }
  .lg-input {
    width: 100%; padding: 12px 14px 12px 40px;
    border: 2px solid #e5e9f5;
    border-radius: 12px; font-size: .95rem;
    font-family: 'DM Sans', sans-serif;
    color: #1a1a2e; background: #f8faff;
    outline: none; transition: border .2s, box-shadow .2s;
    box-sizing: border-box;
  }
  .lg-input:focus { border-color: #1a73e8; background: #fff; box-shadow: 0 0 0 3px rgba(26,115,232,0.1); }
  .lg-input::placeholder { color: #c4c9d9; }
  .lg-pw-eye {
    position: absolute; right: 14px; top: 50%;
    transform: translateY(-50%);
    background: none; border: none; cursor: pointer;
    color: #9ca3af; font-size: .9rem; padding: 0;
    transition: color .2s;
  }
  .lg-pw-eye:hover { color: #1a73e8; }

  /* Remember / Forgot */
  .lg-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; }
  .lg-remember { display: flex; align-items: center; gap: 7px; font-size: .85rem; color: #5a6a85; cursor: pointer; }
  .lg-remember input { accent-color: #1a73e8; width: 15px; height: 15px; cursor: pointer; }
  .lg-forgot { font-size: .85rem; color: #1a73e8; text-decoration: none; font-weight: 600; }
  .lg-forgot:hover { text-decoration: underline; }

  /* Submit btn */
  .lg-submit {
    width: 100%;
    padding: 13px 0;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    color: #fff; border: none; border-radius: 12px;
    font-size: 1rem; font-weight: 700;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer; transition: opacity .2s, transform .2s;
    box-shadow: 0 4px 20px rgba(26,115,232,0.35);
    margin-bottom: 24px;
  }
  .lg-submit:hover { opacity: .92; transform: translateY(-1px); }
  .lg-submit:active { transform: translateY(0); }

  /* Divider */
  .lg-divider { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
  .lg-divider-line { flex: 1; height: 1px; background: #e5e9f5; }
  .lg-divider-text { font-size: .8rem; color: #9ca3af; white-space: nowrap; }

  /* Social btns */
  .lg-socials { display: flex; gap: 10px; margin-bottom: 28px; }
  .lg-social-btn {
    flex: 1; padding: 11px 0;
    background: #f8faff; border: 2px solid #e5e9f5;
    border-radius: 12px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; color: #5a6a85;
    transition: border-color .2s, background .2s, color .2s;
  }
  .lg-social-btn:hover { background: #fff; }
  .lg-social-google:hover   { border-color: #ea4335; color: #ea4335; }
  .lg-social-facebook:hover { border-color: #1877f2; color: #1877f2; }
  .lg-social-apple:hover    { border-color: #111; color: #111; }

  /* Terms */
  .lg-terms { font-size: .78rem; color: #9ca3af; text-align: center; line-height: 1.6; }
  .lg-terms a { color: #1a73e8; text-decoration: none; font-weight: 600; }
  .lg-terms a:hover { text-decoration: underline; }

  /* Success tick on field */
  .lg-tick { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); color: #22c55e; font-size: .85rem; }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .lg-left  { display: none; }
    .lg-right { width: 100%; padding: 40px 28px; min-height: 100vh; }
  }
  @media (max-width: 480px) {
    .lg-right { padding: 32px 20px; }
    .lg-title { font-size: 1.5rem; }
  }
`;

/* ─── COMPONENT ─────────────────────────────────────────────── */
export default function Login() {
  const [isLogin, setIsLogin]         = useState(true);
  const [showPw, setShowPw]           = useState(false);
  const [form, setForm]               = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (isLogin) {
      if (!form.email || !form.password) return alert("Please fill all fields");
    } else {
      if (!form.name || !form.email || !form.password) return alert("Please fill all fields");
    }
    localStorage.setItem("user", JSON.stringify({ name: form.name || "User", email: form.email }));
    alert(isLogin ? "Login successful!" : "Account created!");
    navigate("/");
  };

  const features = [
    { icon: <FaHeartbeat />, bg: "rgba(239,68,68,0.2)", color: "#f87171", label: "Expert Medical Care",    sub: "200+ specialist doctors" },
    { icon: <FaShieldAlt />, bg: "rgba(59,130,246,0.2)", color: "#60a5fa", label: "Secure & Confidential", sub: "Your data is always safe" },
    { icon: <FaUserMd />,    bg: "rgba(139,92,246,0.2)", color: "#c084fc", label: "24/7 Appointments",     sub: "Book anytime, anywhere" },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="lg-root">

        {/* ── LEFT PANEL ──────────────────────────────────── */}
        <div className="lg-left">
          <div className="lg-blob1" /><div className="lg-blob2" />
          <div className="lg-left-inner">

            <Link to="/" className="lg-brand">
              <div className="lg-brand-icon">🏥</div>
              <span className="lg-brand-name">Medi<span>Care+</span></span>
            </Link>

            <h2 className="lg-tagline">
              Your Health,<br />Our <em>Priority</em>
            </h2>
            <p className="lg-desc">
              Join 50,000+ patients who trust MediCare+ for world-class healthcare,
              expert specialists, and seamless appointment booking.
            </p>

            <div className="lg-features">
              {features.map((f, i) => (
                <div key={i} className="lg-feature">
                  <div className="lg-feat-icon" style={{ background: f.bg, color: f.color }}>{f.icon}</div>
                  <div>
                    <div className="lg-feat-label">{f.label}</div>
                    <div className="lg-feat-sub">{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg-dots">
              <div className="lg-dot active" /><div className="lg-dot" /><div className="lg-dot" />
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL ─────────────────────────────────── */}
        <div className="lg-right">

          {/* Mobile logo */}
          <div style={{ display: "none", marginBottom: 28 }} className="lg-mob-logo">
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
              <span style={{ fontSize: "1.6rem" }}>🏥</span>
              <span style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.5rem", fontWeight: 800, color: "#1a1a2e" }}>
                Medi<span style={{ color: "#1a73e8" }}>Care+</span>
              </span>
            </Link>
          </div>

          <h1 className="lg-title">{isLogin ? "Welcome back 👋" : "Create account 🎉"}</h1>
          <p className="lg-subtitle">{isLogin ? "Sign in to your MediCare+ account" : "Start your healthcare journey today"}</p>

          {/* Toggle */}
          <div className="lg-toggle">
            <button className={`lg-toggle-btn ${isLogin ? "active" : ""}`}  onClick={() => setIsLogin(true)}>Login</button>
            <button className={`lg-toggle-btn ${!isLogin ? "active" : ""}`} onClick={() => setIsLogin(false)}>Sign Up</button>
          </div>

          <form onSubmit={submit}>
            {/* Name field */}
            {!isLogin && (
              <div className="lg-field">
                <label className="lg-label">Full Name</label>
                <div className="lg-input-wrap">
                  <FaUser className="lg-input-icon" />
                  <input className="lg-input" name="name" value={form.name} onChange={change} placeholder="Dr. John Doe" />
                  {form.name.length > 2 && <FaCheckCircle className="lg-tick" />}
                </div>
              </div>
            )}

            {/* Email */}
            <div className="lg-field">
              <label className="lg-label">Email Address</label>
              <div className="lg-input-wrap">
                <FaEnvelope className="lg-input-icon" />
                <input className="lg-input" type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" />
                {form.email.includes("@") && <FaCheckCircle className="lg-tick" />}
              </div>
            </div>

            {/* Password */}
            <div className="lg-field">
              <label className="lg-label">Password</label>
              <div className="lg-input-wrap">
                <FaLock className="lg-input-icon" />
                <input className="lg-input" type={showPw ? "text" : "password"} name="password" value={form.password} onChange={change} placeholder="••••••••" style={{ paddingRight: 42 }} />
                <button type="button" className="lg-pw-eye" onClick={() => setShowPw(p => !p)}>
                  {showPw ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Remember / Forgot */}
            {isLogin && (
              <div className="lg-row">
                <label className="lg-remember">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className="lg-forgot">Forgot password?</a>
              </div>
            )}

            <button type="submit" className="lg-submit">
              {isLogin ? "Sign In →" : "Create Account →"}
            </button>
          </form>

          {/* Divider */}
          <div className="lg-divider">
            <div className="lg-divider-line" />
            <span className="lg-divider-text">or continue with</span>
            <div className="lg-divider-line" />
          </div>

          {/* Social */}
          <div className="lg-socials">
            <button className="lg-social-btn lg-social-google"><FaGoogle /></button>
            <button className="lg-social-btn lg-social-facebook"><FaFacebookF /></button>
            <button className="lg-social-btn lg-social-apple"><FaApple /></button>
          </div>

          {/* Terms */}
          <p className="lg-terms">
            By continuing, you agree to MediCare+&apos;s{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </p>
        </div>

      </div>

      {/* Mobile logo show fix */}
      <style>{`
        @media (max-width: 900px) {
          .lg-mob-logo { display: flex !important; }
        }
      `}</style>
    </>
  );
}