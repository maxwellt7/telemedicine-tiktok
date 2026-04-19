"use client";

import { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    condition: "",
    appointmentTime: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  if (submitted) {
    return (
      <div
        style={{
          background: "white",
          borderRadius: "1.5rem",
          padding: "3rem",
          textAlign: "center",
          boxShadow: "0 4px 30px rgba(15, 61, 56, 0.1)",
        }}
      >
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
        <h3 style={{ fontFamily: "var(--font-fraunces), serif", fontWeight: 700, fontSize: "1.5rem", marginBottom: "0.75rem" }}>
          You&apos;re all set!
        </h3>
        <p style={{ color: "#5C7470" }}>
          We&apos;ll connect you with a licensed provider shortly. Check your email for confirmation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "white",
        borderRadius: "1.5rem",
        padding: "2.5rem",
        boxShadow: "0 4px 30px rgba(15, 61, 56, 0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
            First name
          </label>
          <input
            className="input-field"
            type="text"
            name="firstName"
            required
            placeholder="Jane"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>
        <div>
          <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
            Last name
          </label>
          <input
            className="input-field"
            type="text"
            name="lastName"
            required
            placeholder="Smith"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>
      </div>

      <div>
        <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
          Email address
        </label>
        <input
          className="input-field"
          type="email"
          name="email"
          required
          placeholder="jane@example.com"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
          Phone number
        </label>
        <input
          className="input-field"
          type="tel"
          name="phone"
          required
          placeholder="(555) 000-0000"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
          Condition
        </label>
        <select
          className="input-field"
          name="condition"
          required
          value={formData.condition}
          onChange={handleChange}
        >
          <option value="">Select a condition</option>
          {["General illness", "UTI", "Sinus infection", "Allergies", "Skin condition", "Mental health", "Prescription refill", "Other"].map(o => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <div>
        <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "#5C7470", marginBottom: "0.375rem" }}>
          Preferred appointment time
        </label>
        <select
          className="input-field"
          name="appointmentTime"
          required
          value={formData.appointmentTime}
          onChange={handleChange}
        >
          <option value="">Select a time</option>
          {["ASAP", "Morning (8am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–9pm)"].map(o => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      {error && (
        <p style={{ color: "#E8522A", fontSize: "0.875rem", margin: 0 }}>{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{
          background: submitting ? "#ccc" : "#E8522A",
          color: "white",
          padding: "1rem",
          borderRadius: "9999px",
          border: "none",
          fontFamily: "var(--font-dm-sans), sans-serif",
          fontWeight: 700,
          fontSize: "1rem",
          cursor: submitting ? "not-allowed" : "pointer",
          transition: "opacity 0.2s",
        }}
      >
        {submitting ? "Submitting..." : "Book Free Consultation →"}
      </button>

      <p style={{ textAlign: "center", fontSize: "0.8125rem", color: "#5C7470", margin: 0 }}>
        No credit card required · HIPAA compliant · Cancel anytime
      </p>
    </form>
  );
}
