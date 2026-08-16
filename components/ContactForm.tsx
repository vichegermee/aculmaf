"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, subject, message }),
    })
      .then((r) => r.json().then((data) => ({ ok: r.ok, data })))
      .then((result) => {
        setSubmitting(false);
        if (!result.ok || !result.data.success) {
          setError(
            result.data?.message ||
              "Impossible d'envoyer votre message pour le moment. Réessayez."
          );
          return;
        }
        setSubmitted(true);
      })
      .catch(() => {
        setSubmitting(false);
        setError(
          "Impossible de contacter le serveur. Vérifiez votre connexion et réessayez."
        );
      });
  }

  if (submitted) {
    return (
      <div
        className="card elev-md"
        style={{
          background: "var(--color-accent-2-100)",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <p className="card-title" style={{ fontSize: "22px", margin: "0 0 10px" }}>
          Merci pour votre message !
        </p>
        <p
          style={{
            fontSize: "15px",
            margin: 0,
            color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
          }}
        >
          Votre message a bien été envoyé. Notre équipe vous répondra dans
          les meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "18px" }}>
      <div className="field">
        <label htmlFor="c-name">Nom complet</label>
        <input
          className="input"
          id="c-name"
          name="name"
          placeholder="Votre nom"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
        <div className="field">
          <label htmlFor="c-email">E-mail</label>
          <input
            className="input"
            id="c-email"
            name="email"
            type="email"
            placeholder="vous@exemple.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="c-phone">Téléphone (facultatif)</label>
          <input
            className="input"
            id="c-phone"
            name="phone"
            type="tel"
            placeholder="+237 6 XX XX XX XX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-subject">Sujet</label>
        <input
          className="input"
          id="c-subject"
          name="subject"
          placeholder="Don, partenariat, presse..."
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="c-message">Message</label>
        <textarea
          className="input"
          id="c-message"
          name="message"
          rows={5}
          placeholder="Votre message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          style={{
            fontSize: "14px",
            color: "var(--color-accent-800)",
            background: "var(--color-accent-100)",
            borderRadius: "var(--radius-md)",
            padding: "12px 16px",
          }}
        >
          {error}
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? "Envoi en cours…" : "Envoyer le message"}
      </button>
    </form>
  );
}
