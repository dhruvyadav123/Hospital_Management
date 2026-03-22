import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography, Button, Chip } from "@mui/material";
import {
  People,
  Emergency,
  HealthAndSafety,
  MedicalServices,
  Psychology,
  Healing,
  Favorite,
  ArrowForward,
  Star,
  Verified,
  Phone,
  WhatsApp,
} from "@mui/icons-material";

/* ─── DATA ─────────────────────────────────────────────────── */
const doctors = [
  { id: 1, name: "Dr. Sarah Johnson",   specialty: "Cardiologist",  experience: "15+ years", rating: 4.9, img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400" },
  { id: 2, name: "Dr. Michael Chen",    specialty: "Neurologist",   experience: "12+ years", rating: 4.8, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400" },
  { id: 3, name: "Dr. Emily Rodriguez", specialty: "Pediatrician",  experience: "10+ years", rating: 4.9, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400" },
  { id: 4, name: "Dr. James Wilson",    specialty: "Orthopedic",    experience: "18+ years", rating: 4.7, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400" },
];

const departments = [
  { id: 1, name: "Cardiology",     desc: "Advanced heart care with state-of-the-art technology and expert cardiologists",      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500",  icon: Favorite,        color: "from-red-500 to-pink-500"    },
  { id: 2, name: "Neurology",      desc: "Comprehensive brain and nervous system treatments with cutting-edge diagnostics",     img: "https://images.unsplash.com/photo-1559757175-5700dde67548?w=500",  icon: Psychology,      color: "from-purple-500 to-indigo-500"},
  { id: 3, name: "Orthopedics",    desc: "Complete bone, joint, and muscle care with advanced surgical techniques",             img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500",  icon: Healing,         color: "from-blue-500 to-cyan-500"   },
  { id: 4, name: "Pediatrics",     desc: "Specialized care for children from newborns to adolescents",                         img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=500",  icon: HealthAndSafety, color: "from-green-500 to-emerald-500"},
  { id: 5, name: "Dermatology",    desc: "Expert skin, hair, and nail care with advanced cosmetic treatments",                  img: "https://images.unsplash.com/photo-1620912189865-e3f8f6b75f8f?w=500",  icon: MedicalServices, color: "from-orange-500 to-red-500"  },
  { id: 6, name: "Emergency Care", desc: "24/7 emergency services with rapid response and critical care",                       img: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=500",  icon: Emergency,       color: "from-red-600 to-red-800"     },
];

const testimonials = [
  { id: 1, name: "John Davis",    role: "Cardiology Patient",    content: "Exceptional care and professional staff. The doctors truly care about their patients' well-being.", rating: 5, img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
  { id: 2, name: "Maria Garcia",  role: "Neurology Patient",     content: "The best hospital experience I've ever had. State-of-the-art equipment and compassionate care.",    rating: 5, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
  { id: 3, name: "Robert Taylor", role: "Orthopedic Patient",    content: "Recovered faster than expected thanks to the excellent rehabilitation program.",                     rating: 4, img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" },
];

const achievements = [
  { number: "50K+", label: "Happy Patients",  icon: People         },
  { number: "200+", label: "Expert Doctors",  icon: MedicalServices},
  { number: "24/7", label: "Emergency Care",  icon: Emergency      },
  { number: "98%",  label: "Success Rate",    icon: Verified       },
];

/* ─── STYLES ────────────────────────────────────────────────── */
const css = `
  .hm-section  { width: 100%; }
  .hm-wrap     { width: 100%; max-width: 1280px; margin-left: auto; margin-right: auto; padding-left: 24px; padding-right: 24px; box-sizing: border-box; }

  /* 4-col stat grid */
  .hm-stats    { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  /* 3-col dept grid */
  .hm-depts    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
  /* 4-col doctor grid */
  .hm-doctors  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
  /* 3-col testimonial grid */
  .hm-testi    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }

  @media (max-width: 1024px) {
    .hm-depts   { grid-template-columns: repeat(2, 1fr); }
    .hm-doctors { grid-template-columns: repeat(2, 1fr); }
    .hm-testi   { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 768px) {
    .hm-stats   { grid-template-columns: repeat(2, 1fr); }
    .hm-depts   { grid-template-columns: 1fr; }
    .hm-doctors { grid-template-columns: repeat(2, 1fr); }
    .hm-testi   { grid-template-columns: 1fr; }
  }
  @media (max-width: 480px) {
    .hm-wrap    { padding-left: 16px; padding-right: 16px; }
    .hm-stats   { grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .hm-doctors { grid-template-columns: 1fr; }
  }

  /* stat card */
  .hm-stat-card {
    border-radius: 16px;
    padding: 24px 20px;
    color: #fff;
    background: linear-gradient(135deg, #1a73e8, #673ab7);
    display: flex; flex-direction: column; align-items: flex-start;
    box-shadow: 0 8px 24px rgba(26,115,232,0.25);
    transition: transform .25s;
  }
  .hm-stat-card:hover { transform: translateY(-4px); }
  .hm-stat-num   { font-size: 2rem;  font-weight: 800; margin-top: 8px; }
  .hm-stat-label { font-size: .85rem; opacity: .9; margin-top: 4px; }

  /* service card */
  .hm-svc-card {
    border-radius: 20px !important;
    overflow: hidden !important;
    transition: transform .3s, box-shadow .3s !important;
    height: 100%;
  }
  .hm-svc-card:hover { transform: translateY(-8px) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important; }

  /* doctor card */
  .hm-doc-card {
    border-radius: 20px !important;
    overflow: hidden !important;
    transition: transform .3s, box-shadow .3s !important;
    height: 100%;
  }
  .hm-doc-card:hover { transform: translateY(-8px) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important; }

  /* testimonial card */
  .hm-test-card {
    border-radius: 20px !important;
    padding: 24px !important;
    transition: transform .3s, box-shadow .3s !important;
    height: 100%;
  }
  .hm-test-card:hover { transform: translateY(-4px) !important; box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important; }

  /* section headings */
  .hm-sec-head  { text-align: center; margin-bottom: 48px; }
  .hm-sec-title { font-size: clamp(1.8rem, 3vw, 2.8rem); font-weight: 800; color: #1a1a2e; margin: 12px 0 12px; }
  .hm-sec-sub   { font-size: 1.05rem; color: #5a6a85; max-width: 560px; margin: 0 auto; }

  /* hero buttons row */
  .hm-hero-btns { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; }

  /* bounce arrow */
  @keyframes hm-bounce { 0%,100%{transform:translateY(0) rotate(90deg)} 50%{transform:translateY(8px) rotate(90deg)} }
  .hm-bounce { animation: hm-bounce 1.4s infinite; }

  /* fade-up */
  @keyframes hm-fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  .hm-fade-up { animation: hm-fadeUp .75s ease both; }
`;

/* ─── SUB-COMPONENTS ────────────────────────────────────────── */
const StatCard = ({ icon: Icon, number, label }) => (
  <div className="hm-stat-card">
    <Icon style={{ fontSize: 36 }} />
    <div className="hm-stat-num">{number}</div>
    <div className="hm-stat-label">{label}</div>
  </div>
);

const ServiceCard = ({ dept }) => {
  const Icon = dept.icon;
  return (
    <Card className="hm-svc-card">
      <div style={{ position: "relative", height: 192 }}>
        <CardMedia component="img" image={dept.img} alt={dept.name} style={{ height: "100%", objectFit: "cover" }} />
        <div className={`absolute inset-0 bg-gradient-to-t ${dept.color}`} style={{ opacity: 0.6, position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", bottom: 16, left: 16, color: "#fff" }}>
          <Icon style={{ fontSize: 32 }} />
        </div>
      </div>
      <CardContent>
        <Typography variant="h6" fontWeight={700} gutterBottom>{dept.name}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{dept.desc}</Typography>
        <Button size="small" color="primary" endIcon={<ArrowForward />} component={Link} to={`/departments/${dept.id}`}>
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
};

const DoctorCard = ({ doctor }) => (
  <Card className="hm-doc-card">
    <div style={{ position: "relative", height: 240 }}>
      <CardMedia component="img" image={doctor.img} alt={doctor.name} style={{ height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 12, right: 12 }}>
        <Chip
          icon={<Star style={{ color: "#f59e0b" }} />}
          label={doctor.rating}
          size="small"
          sx={{ background: "#fff", fontWeight: 700 }}
        />
      </div>
    </div>
    <CardContent>
      <Typography variant="h6" fontWeight={700}>{doctor.name}</Typography>
      <Typography variant="body2" color="primary" fontWeight={600} sx={{ mb: 0.5 }}>{doctor.specialty}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{doctor.experience} experience</Typography>
      <Button variant="outlined" size="small" fullWidth component={Link} to={`/doctors/${doctor.id}`}>
        View Profile
      </Button>
    </CardContent>
  </Card>
);

const TestimonialCard = ({ testimonial }) => (
  <Card className="hm-test-card">
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
      <img src={testimonial.img} alt={testimonial.name} style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
      <div>
        <Typography variant="subtitle1" fontWeight={700}>{testimonial.name}</Typography>
        <Typography variant="caption" color="text.secondary">{testimonial.role}</Typography>
        <div style={{ display: "flex", marginTop: 4 }}>
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} style={{ fontSize: 14, color: "#f59e0b" }} />
          ))}
        </div>
      </div>
    </div>
    <Typography variant="body2" color="text.secondary" fontStyle="italic">
      "{testimonial.content}"
    </Typography>
  </Card>
);

/* ─── MAIN COMPONENT ────────────────────────────────────────── */
function Home() {
  return (
    <>
      <style>{css}</style>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hm-section" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600')",
          backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed"
        }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(15,40,100,0.92),rgba(80,20,130,0.88))" }} />
        </div>

        <div className="hm-wrap" style={{ position: "relative", zIndex: 1 }}>
          <div className="hm-fade-up" style={{ textAlign: "center", color: "#fff" }}>
            <Chip
              icon={<HealthAndSafety />}
              label="Trusted Healthcare Provider Since 1999"
              sx={{ background: "rgba(255,255,255,0.18)", color: "#fff", mb: 3, fontWeight: 600 }}
            />
            <h1 style={{ fontSize: "clamp(2.2rem,5vw,4rem)", fontWeight: 900, lineHeight: 1.15, marginBottom: 20, marginTop: 0 }}>
              Your Health, Our{" "}
              <span style={{ background: "linear-gradient(90deg,#60a5fa,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Priority
              </span>
            </h1>
            <p style={{ fontSize: "clamp(1rem,2vw,1.25rem)", color: "#d1d5db", maxWidth: 640, margin: "0 auto 32px", lineHeight: 1.7 }}>
              Experience world-class healthcare with cutting-edge technology,
              compassionate doctors, and personalized treatment plans.
            </p>
            <div className="hm-hero-btns">
              <Button
                variant="contained" size="large" component={Link} to="/appointments"
                sx={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", borderRadius: "50px", px: 4, py: 1.5, fontSize: "1rem", fontWeight: 700, boxShadow: "0 6px 20px rgba(59,130,246,0.4)", "&:hover": { transform: "translateY(-2px)", boxShadow: "0 10px 25px rgba(59,130,246,0.5)" } }}
              >
                Book Appointment
              </Button>
              <Button
                variant="outlined" size="large" component={Link} to="/contact"
                sx={{ borderRadius: "50px", px: 4, py: 1.5, fontSize: "1rem", fontWeight: 700, borderColor: "rgba(255,255,255,0.7)", color: "#fff", "&:hover": { borderColor: "#fff", background: "rgba(255,255,255,0.1)" } }}
              >
                Emergency Contact
              </Button>
            </div>
          </div>
        </div>

        <ArrowForward className="hm-bounce" style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%) rotate(90deg)", color: "#fff", fontSize: 28 }} />
      </section>

      {/* ── ACHIEVEMENTS ──────────────────────────────────── */}
      <section className="hm-section" style={{ padding: "64px 0", background: "#f8faff" }}>
        <div className="hm-wrap">
          <div className="hm-stats">
            {achievements.map((a, i) => <StatCard key={i} icon={a.icon} number={a.number} label={a.label} />)}
          </div>
        </div>
      </section>

      {/* ── DEPARTMENTS ───────────────────────────────────── */}
      <section className="hm-section" style={{ padding: "72px 0", background: "#fff" }}>
        <div className="hm-wrap">
          <div className="hm-sec-head">
            <Chip label="Medical Excellence" color="primary" />
            <h2 className="hm-sec-title">Our Specialties</h2>
            <p className="hm-sec-sub">Comprehensive medical care across multiple specialties with world-class facilities</p>
          </div>
          <div className="hm-depts">
            {departments.map((d) => <ServiceCard key={d.id} dept={d} />)}
          </div>
        </div>
      </section>

      {/* ── DOCTORS ───────────────────────────────────────── */}
      <section className="hm-section" style={{ padding: "72px 0", background: "linear-gradient(135deg,#eff6ff,#f5f3ff)" }}>
        <div className="hm-wrap">
          <div className="hm-sec-head">
            <Chip label="Expert Doctors" color="secondary" />
            <h2 className="hm-sec-title">Meet Our Specialists</h2>
            <p className="hm-sec-sub">Highly qualified and experienced doctors dedicated to your health</p>
          </div>
          <div className="hm-doctors">
            {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Button variant="contained" size="large" endIcon={<ArrowForward />} component={Link} to="/doctors" sx={{ borderRadius: "50px", px: 4, fontWeight: 700 }}>
              View All Doctors
            </Button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <section className="hm-section" style={{ padding: "72px 0", background: "#fff" }}>
        <div className="hm-wrap">
          <div className="hm-sec-head">
            <Chip label="Patient Stories" color="success" />
            <h2 className="hm-sec-title">What Our Patients Say</h2>
            <p className="hm-sec-sub">Real experiences from patients who trusted us with their health</p>
          </div>
          <div className="hm-testi">
            {testimonials.map((t) => <TestimonialCard key={t.id} testimonial={t} />)}
          </div>
        </div>
      </section>

      {/* ── EMERGENCY CTA ─────────────────────────────────── */}
      <section className="hm-section" style={{ position: "relative", padding: "80px 0", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1600')",
          backgroundSize: "cover", backgroundPosition: "center"
        }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(15,40,100,0.96),rgba(80,20,130,0.94))" }} />
        </div>
        <div className="hm-wrap" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", color: "#fff" }}>
            <Emergency style={{ fontSize: 56, marginBottom: 20, color: "#f87171" }} />
            <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 800, marginBottom: 16, marginTop: 0 }}>
              24/7 Emergency Services
            </h2>
            <p style={{ fontSize: "1.1rem", color: "#d1d5db", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 }}>
              Immediate medical assistance available round the clock.
              Our emergency team is always ready to provide critical care.
            </p>
            <div className="hm-hero-btns">
              <Button
                variant="contained" size="large" startIcon={<Phone />}
                sx={{ background: "#fff", color: "#1e3a8a", borderRadius: "50px", px: 4, fontWeight: 700, "&:hover": { background: "#f0f6ff", transform: "translateY(-2px)" } }}
              >
                Call: +1 (555) 123-4567
              </Button>
              <Button
                variant="outlined" size="large" startIcon={<WhatsApp />}
                sx={{ borderRadius: "50px", px: 4, fontWeight: 700, borderColor: "rgba(255,255,255,0.7)", color: "#fff", "&:hover": { borderColor: "#fff", background: "rgba(255,255,255,0.1)" } }}
              >
                WhatsApp Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;