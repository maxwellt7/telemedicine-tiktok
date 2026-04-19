import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <div style={{ fontFamily: "var(--font-dm-sans), sans-serif", color: "#0A1A18" }}>
      {/* Navbar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(250, 247, 244, 0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(15, 61, 56, 0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#0F3D38",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontFamily: "var(--font-fraunces), serif",
              fontWeight: 700,
              fontSize: "0.875rem",
            }}
          >
            S
          </div>
          <span style={{ fontWeight: 600, fontSize: "1rem", color: "#0F3D38" }}>Sacred Heart</span>
        </div>
        <a
          href="#book"
          style={{
            background: "#E8522A",
            color: "white",
            padding: "0.625rem 1.5rem",
            borderRadius: "9999px",
            fontWeight: 600,
            fontSize: "0.9375rem",
            textDecoration: "none",
          }}
        >
          Book Free Consult
        </a>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "100vh",
          paddingTop: "7rem",
          paddingBottom: "5rem",
          background: "linear-gradient(135deg, #FAF7F4 0%, #EBF5F3 100%)",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 2rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(15, 61, 56, 0.08)",
                borderRadius: "9999px",
                padding: "0.375rem 1rem",
                marginBottom: "1.5rem",
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "#0F3D38",
              }}
            >
              ⚡ No insurance required
            </div>
            <h1
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: "1.5rem",
                color: "#0A1A18",
              }}
            >
              See a Doctor{" "}
              <span style={{ color: "#0F3D38" }}>in 15 Minutes</span>
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#5C7470",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
                maxWidth: 480,
              }}
            >
              From your phone. No waiting rooms, no insurance required, no BS.
              Real licensed providers who actually have time for you.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <a
                href="#book"
                style={{
                  background: "#E8522A",
                  color: "white",
                  padding: "0.875rem 2rem",
                  borderRadius: "9999px",
                  fontWeight: 700,
                  fontSize: "1rem",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(232, 82, 42, 0.3)",
                }}
              >
                Book Free Consultation →
              </a>
              <a
                href="#how-it-works"
                style={{
                  color: "#0F3D38",
                  padding: "0.875rem 2rem",
                  borderRadius: "9999px",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  border: "2px solid rgba(15, 61, 56, 0.3)",
                }}
              >
                How it works
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {["No insurance needed", "Prescriptions sent to your pharmacy", "HIPAA compliant"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.9375rem", color: "#5C7470" }}>
                  <span style={{ color: "#0F3D38", fontWeight: 700 }}>✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Floating cards */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div
              style={{
                background: "white",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                boxShadow: "0 20px 60px rgba(15, 61, 56, 0.12)",
                width: 280,
                animation: "var(--animate-float)",
              }}
            >
              <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.75rem" }}>
                UPCOMING APPOINTMENT
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "#EBF5F3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.25rem",
                  }}
                >
                  👨‍⚕️
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "#0A1A18" }}>Dr. Chen, MD</div>
                  <div style={{ fontSize: "0.8125rem", color: "#5C7470" }}>Internal Medicine</div>
                </div>
              </div>
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.75rem",
                  background: "#EBF5F3",
                  borderRadius: "0.75rem",
                  fontSize: "0.875rem",
                  color: "#0F3D38",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                Today · 2:30 PM · Video Call
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -20,
                right: 20,
                background: "#0F3D38",
                color: "white",
                borderRadius: "1rem",
                padding: "1rem 1.25rem",
                boxShadow: "0 10px 30px rgba(15, 61, 56, 0.3)",
                animation: "var(--animate-float-reverse)",
              }}
            >
              <div style={{ fontSize: "1.75rem", fontWeight: 900 }}>12 min</div>
              <div style={{ fontSize: "0.75rem", opacity: 0.7 }}>avg wait time</div>
              <div style={{ fontSize: "0.6875rem", marginTop: "0.25rem", opacity: 0.5 }}>vs 26 days at a clinic</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Patients Switch */}
      <section style={{ background: "#FAF7F4", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 900,
                color: "#0A1A18",
                marginBottom: "1rem",
              }}
            >
              Why Patients Switch
            </h2>
            <p style={{ color: "#5C7470", fontSize: "1.0625rem", maxWidth: 480, margin: "0 auto" }}>
              Traditional healthcare is broken. We fixed it.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[
              { icon: "⚡", title: "See someone fast", desc: "Connect with a licensed provider in minutes, not weeks.", bg: "#EBF5F3" },
              { icon: "🎓", title: "Real licensed doctors", desc: "Board-certified physicians licensed in your state.", bg: "#FEF0EB" },
              { icon: "💊", title: "Prescriptions delivered", desc: "Get prescriptions sent directly to your local pharmacy.", bg: "#EBF5F3" },
              { icon: "🌙", title: "24/7, including holidays", desc: "Care when you need it — mornings, nights, weekends.", bg: "#FEF0EB" },
            ].map(card => (
              <div key={card.title} style={{ background: card.bg, borderRadius: "1.25rem", padding: "2rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{card.icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--font-fraunces), serif",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "#0A1A18",
                    marginBottom: "0.5rem",
                  }}
                >
                  {card.title}
                </h3>
                <p style={{ color: "#5C7470", fontSize: "0.9375rem", lineHeight: 1.6 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" style={{ background: "#0F3D38", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 900,
                color: "white",
                marginBottom: "1rem",
              }}
            >
              Simple Process
            </h2>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem" }}>
              From phone to provider in three easy steps.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2rem",
              marginBottom: "3rem",
            }}
          >
            {[
              { icon: "📋", title: "Fill out a quick intake", desc: "A 2-minute health form tells us what you need." },
              { icon: "⚡", title: "Get matched instantly", desc: "We connect you with a licensed provider in your state." },
              { icon: "🩺", title: "Video visit + care plan", desc: "Meet your doctor, get a care plan and prescription." },
            ].map(step => (
              <div key={step.title} style={{ textAlign: "center", color: "white" }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem",
                    fontSize: "1.75rem",
                  }}
                >
                  {step.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 700, fontSize: "1.25rem", marginBottom: "0.625rem" }}>
                  {step.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9375rem", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem",
              borderTop: "1px solid rgba(255,255,255,0.15)",
              paddingTop: "2.5rem",
              textAlign: "center",
              color: "white",
            }}
          >
            {[
              { val: "15 min", label: "Average time to provider" },
              { val: "50K+", label: "Patients treated" },
              { val: "4.9★", label: "Average patient rating" },
            ].map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "2.5rem", fontWeight: 900 }}>
                  {stat.val}
                </div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: "#FAF7F4", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                fontWeight: 900,
                color: "#0A1A18",
                marginBottom: "1rem",
              }}
            >
              Real Patients
            </h2>
            <p style={{ color: "#5C7470", fontSize: "1.0625rem" }}>Don&apos;t take our word for it.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                name: "Sarah M.",
                location: "Jacksonville, FL",
                text: "I had a UTI on a Sunday night and couldn't wait until Monday. Got seen in 12 minutes, had my prescription by morning. Absolutely incredible.",
                dark: false,
              },
              {
                name: "Marcus T.",
                location: "Tampa, FL",
                text: "My son had an ear infection on Christmas Eve. Sacred Heart had us connected to a doctor in under 10 minutes. Prescription was at the pharmacy by 9 PM.",
                dark: true,
              },
              {
                name: "Priya K.",
                location: "Orlando, FL",
                text: "I travel for work constantly and can never make it to a clinic. This service has been a game-changer. The doctors are knowledgeable and actually listen.",
                dark: false,
              },
            ].map(t => (
              <div
                key={t.name}
                style={{
                  background: t.dark ? "#0F3D38" : "white",
                  borderRadius: "1.25rem",
                  padding: "2rem",
                  boxShadow: t.dark ? "none" : "0 4px 20px rgba(15, 61, 56, 0.08)",
                  color: t.dark ? "white" : "#0A1A18",
                }}
              >
                <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1rem", color: "#E8522A" }}>
                  {[0,1,2,3,4].map(i => <span key={i}>★</span>)}
                </div>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.7,
                    marginBottom: "1.5rem",
                    color: t.dark ? "rgba(255,255,255,0.8)" : "#5C7470",
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: t.dark ? "rgba(255,255,255,0.15)" : "#EBF5F3",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-fraunces), serif",
                      fontWeight: 700,
                      color: t.dark ? "white" : "#0F3D38",
                      fontSize: "1rem",
                    }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>{t.name}</div>
                    <div style={{ fontSize: "0.8125rem", color: t.dark ? "rgba(255,255,255,0.5)" : "#5C7470" }}>
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="book" style={{ background: "#EBF5F3", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2
              style={{
                fontFamily: "var(--font-fraunces), serif",
                fontSize: "clamp(2rem, 4vw, 2.5rem)",
                fontWeight: 900,
                color: "#0A1A18",
                marginBottom: "0.75rem",
              }}
            >
              Book Free Consultation
            </h2>
            <p style={{ color: "#5C7470", fontSize: "1rem" }}>
              A licensed provider will reach out within minutes.
            </p>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0A1A18", color: "rgba(255,255,255,0.6)", padding: "3rem 2rem" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "#1A5C55",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontFamily: "var(--font-fraunces), serif",
                fontWeight: 700,
              }}
            >
              S
            </div>
            <span style={{ color: "white", fontWeight: 600 }}>Sacred Heart Telemedicine</span>
          </div>
          <div style={{ display: "flex", gap: "2rem", fontSize: "0.875rem", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Terms of Service</a>
            <a href="#" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>Provider Licensing</a>
          </div>
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", maxWidth: 560 }}>
            <strong style={{ color: "rgba(255,255,255,0.5)" }}>Medical Disclaimer:</strong> Sacred Heart Telemedicine provides general medical consultations and is not a substitute for emergency medical care.
          </p>
          <p style={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.3)" }}>
            © 2026 Sacred Heart Telemedicine. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
