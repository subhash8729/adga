"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

interface BookDemoFormProps {
  defaultCourse?: string;
  defaultMessage?: string;
  metadata?: Record<string, unknown>;
  source?: string;
  formType?: "Book Demo" | "Course Enquiry" | "Consultation";
  submitLabel?: string;
  onSuccess?: () => void;
}

export function BookDemoForm({
  defaultCourse = "ACCA",
  defaultMessage = "",
  metadata,
  source = "book_demo_form",
  formType = "Book Demo",
  submitLabel = "Book Free Demo",
  onSuccess,
}: BookDemoFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(defaultCourse);
  const [message, setMessage] = useState(defaultMessage);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: formType,
          source,
          name,
          email,
          phone,
          course,
          message: message || undefined,
          ...(metadata ? { metadata } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Our admissions team will reach out shortly."
      );
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      onSuccess?.();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Full Name *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Email Address *
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Phone Number *
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Select Course *
        </label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        >
          <option value="ACCA">ACCA</option>
          <option value="ELITE (MORNING) - Dehradun">
            ELITE (MORNING) - Dehradun
          </option>
          <option value="GEMS (EVENING) - Global">
            GEMS (EVENING) - Global
          </option>
          <option value="CHAMPION (MORNING) - Chandigarh">
            CHAMPION (MORNING) - Chandigarh
          </option>
          <option value="EXPLORER (WEEKEND & WEEKDAYS)">
            EXPLORER (WEEKEND & WEEKDAYS)
          </option>
          <option value="CMA">CMA</option>
          <option value="CA">CA / CA Foundation</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Message (optional)
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your current education or preferred batch timing..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-orange-600 disabled:opacity-70"
      >
        {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitLabel}
      </button>

      {status === "success" && (
        <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800 ring-1 ring-emerald-200">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200">
          {feedback}
        </p>
      )}
    </form>
  );
}
