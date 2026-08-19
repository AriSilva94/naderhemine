"use client";

import { useState } from "react";
import { site } from "../site";

export default function ContactForm({
  title,
  messageLabel = "Mensagem",
  submitLabel = "Enviar",
  intro,
}: {
  title: string;
  messageLabel?: string;
  submitLabel?: string;
  intro?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      `Olá, Dr. Nader! Meu nome é ${name}.`,
      message,
      email && `Meu e-mail: ${email}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    window.open(`${site.whatsapp}&text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <form className="nh-form" onSubmit={handleSubmit} data-reveal>
      <div className="nh-eyebrow nh-mb-22">{title}</div>
      {intro && <p className="nh-body nh-mb-24">{intro}</p>}

      <label className="nh-field">
        <span>Nome completo</span>
        <input
          type="text"
          name="nome"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome Completo"
        />
      </label>

      <label className="nh-field">
        <span>E-mail</span>
        <input
          type="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
      </label>

      <label className="nh-field">
        <span>{messageLabel}</span>
        <textarea
          name="mensagem"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <button type="submit" className="nh-cta nh-cta--gold nh-form-submit">
        {submitLabel}
      </button>
    </form>
  );
}
