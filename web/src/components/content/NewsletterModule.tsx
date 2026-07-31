"use client";

import { useState, type FormEvent } from "react";

type Props = {
  leadMagnet?: string;
  source?: string;
};

type Status = "idle" | "loading" | "success" | "error" | "empty";

export function NewsletterModule({
  leadMagnet = "AI Tool Stack Checklist",
  source = "newsletter-module",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim()) {
      setStatus("empty");
      setMessage("Enter your email to get the checklist.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/v1/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, leadMagnet }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data?.error?.message ?? "Something went wrong. Try again.");
        return;
      }
      setStatus("success");
      setMessage(
        data.status === "already_subscribed"
          ? "You are already on the list."
          : "Check your inbox — checklist on the way (or queued in stub mode).",
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <h2 id="newsletter-heading">Get the {leadMagnet}</h2>
      <p>
        Practical AI software decisions in your inbox. No fake urgency. Unsubscribe
        anytime.
      </p>
      <form className="newsletter__form" onSubmit={onSubmit} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          aria-invalid={status === "empty" || status === "error"}
          aria-describedby="newsletter-status"
        />
        <button
          type="submit"
          className="btn btn--primary"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Subscribing…" : "Get the checklist"}
        </button>
      </form>
      <p
        id="newsletter-status"
        className={`newsletter__status newsletter__status--${status}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </section>
  );
}
