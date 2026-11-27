"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export function ContactForm({ email }: { email: string }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    const formData = new FormData(event.currentTarget);
    const subject = `Prise de contact portfolio — ${formData.get("name")}`;
    const body = `Nom : ${formData.get("name")}\nE-mail : ${formData.get("email")}\n\n${formData.get("message")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span>MESSAGE DIRECT</span></div>
      <label htmlFor="contact-name">Votre nom</label>
      <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Nom et prénom" required />
      <label htmlFor="contact-email">Votre adresse e-mail</label>
      <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.fr" required />
      <label htmlFor="contact-message">Votre message</label>
      <textarea id="contact-message" name="message" rows={4} placeholder="Parlons de votre besoin…" required />
      {!email && <p className="form-note">Ajoutez votre adresse e-mail dans <code>src/data/profile.ts</code> pour activer l’envoi.</p>}
      {submitted && <p className="form-success" role="status">Votre application e-mail devrait s’ouvrir avec le message préparé.</p>}
      <button className="button button-primary form-submit" type="submit" disabled={!email}>
        Préparer le message <Send size={15} /><ArrowUpRight size={14} />
      </button>
      <p className="form-privacy">Le message est préparé dans votre application e-mail. Aucune donnée n’est stockée sur ce site.</p>
    </form>
  );
}
