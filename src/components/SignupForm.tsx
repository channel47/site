"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function SignupForm({
  location = "hero",
  buttonText = "Get the kit when it drops",
}: {
  location?: string;
  buttonText?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? ""); // honeypot

    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setMessage("That email doesn’t look right — mind checking it?");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, location }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setMessage(
        "You’re in. I’ll send the recording and the files the moment they’re ready.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Something broke on my end. Try again, or DM me @ctrlswing.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-md border border-accent/40 bg-accent/5 px-4 py-3.5 text-sm text-fg"
      >
        <span aria-hidden className="mt-0.5 text-accent">
          ✓
        </span>
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      {/* Honeypot — hidden from humans, catches bots */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
      />

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={`email-${location}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${location}`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@brand.com"
          className="flex-1 rounded-md border border-line bg-surface px-4 py-3.5 text-base text-fg placeholder:text-faint outline-none transition-colors focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/40"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-md bg-accent px-5 py-3.5 text-sm font-semibold tracking-tight text-bg whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : buttonText}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-2.5 text-sm text-accent">
          {message}
        </p>
      )}
    </form>
  );
}
