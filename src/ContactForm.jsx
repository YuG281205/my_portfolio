import React, { useState } from "react";

// Paste the ID from your Formspree endpoint: https://formspree.io/f/YOUR_ID
const FORMSPREE_ID = "xqpbgodg";

export default function ContactForm({ to }) {
  const [status, setStatus] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (!FORMSPREE_ID) {
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Portfolio message from ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`;
      setStatus("Opening your email app. Press send there to deliver it.");
      return;
    }
    setStatus("Sending…");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus(`Couldn't send your message. Please email ${to} instead.`);
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <input name="name" placeholder="Your name" aria-label="Your name" required />
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
      <textarea name="message" rows="5" placeholder="Your message" aria-label="Your message" required />
      <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <button className="button button-primary">Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
