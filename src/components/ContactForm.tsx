"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";

export function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
        setStatus({
          type: "error",
          message: "Your message couldn't be sent. Please try again later.",
        });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Message sent. Thanks for reaching out!",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Your message couldn't be sent. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <button
        className="contact-card contact-form-trigger glass-card"
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "contact-form-panel" : undefined}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="contact-icon">
          <Mail size={19} aria-hidden="true" />
        </span>
        <span className="contact-copy">
          <span className="contact-label">Email</span>
          <span className="contact-value">
            {isOpen ? "Close message form" : "Send a message"}
          </span>
        </span>
        <ArrowRight size={17} className="contact-arrow" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="contact-form-panel glass-card"
          id="contact-form-panel"
        >
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-heading">
              <h3>Send a message</h3>
              <p>Your message will be sent directly to my inbox.</p>
            </div>

            <label className="contact-form-field">
              <span>Your email</span>
              <input
                autoComplete="email"
                autoFocus
                maxLength={254}
                name="email"
                required
                type="email"
              />
            </label>

            <label className="contact-form-field">
              <span>Message</span>
              <textarea
                maxLength={5000}
                name="message"
                required
                rows={5}
              />
            </label>

            <button
              className="contact-form-submit"
              disabled={isSending}
              type="submit"
            >
              {isSending ? "Sending..." : "Send"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            {status && (
              <p
                className={`contact-form-status ${status.type}`}
                role={status.type === "error" ? "alert" : "status"}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      )}
    </>
  );
}
