"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "Newsletter Subscribe",
          source: "footer_subscribe_form",
          email: email.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe right now. Please try again.");
        return;
      }
      setStatus("success");
      setMessage(data.message || "Thank you for subscribing to our newsletter!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-md text-center">
      <h3 className="mb-3 text-lg font-bold text-orange-500">
        Subscribe to our Newsletter
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email & stay updated"
          aria-label="Email address for newsletter"
          className="w-full rounded-md border border-orange-500/60 bg-white px-4 py-2.5 text-center text-sm text-gray-800 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-70"
        >
          {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          Subscribe
        </button>
      </form>
      {status === "success" && (
        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-green-700">
          <CheckCircle2 className="h-4 w-4" />
          {message}
        </p>
      )}
      {status === "error" && (
        <p className="mt-2 text-xs font-medium text-red-600">{message}</p>
      )}
    </div>
  );
}
