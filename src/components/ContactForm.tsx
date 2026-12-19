"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { INQUIRY_TYPES } from "@/data/site";

type FormState = {
  name: string;
  email: string;
  organisation: string;
  inquiryType: string;
  message: string;
  website: string; // Honeypot spam trap
};

const INITIAL: FormState = {
  name: "",
  email: "",
  organisation: "",
  inquiryType: INQUIRY_TYPES[0],
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [previewMode, setPreviewMode] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please complete your name, email address and message.");
      return;
    }

    const externalEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    try {
      if (externalEndpoint) {
        // Spam trap: pretend success quietly if filled by bots
        if (form.website.trim() !== "") {
          setStatus("success");
          setFeedback("Thank you. Your message has been received.");
          setForm(INITIAL);
          return;
        }

        const res = await fetch(externalEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            organisation: form.organisation.trim(),
            inquiryType: form.inquiryType,
            message: form.message.trim(),
          }),
        });

        if (!res.ok) throw new Error("Submission failed");
        setPreviewMode(false);
        setStatus("success");
        setFeedback("Thank you for reaching out. Your inquiry has been sent.");
        setForm(INITIAL);
        return;
      }

      // Fallback built-in Next.js API route (validates & confirms preview readiness)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; preview?: boolean };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message ?? "Could not send message. Please try again.");
        return;
      }

      setPreviewMode(Boolean(data.preview));
      setStatus("success");
      setFeedback(data.message ?? "Thank you. Your inquiry has been recorded.");
      setForm(INITIAL);
    } catch {
      setStatus("error");
      setFeedback(
        "Something went wrong while sending your message. Please try again or reach out via LinkedIn."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="border border-[#9E7B3B]/45 bg-[#FAF7F1] p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-6 w-6 text-[#5E1924] shrink-0 mt-0.5" strokeWidth={1.6} />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C24]">
              Inquiry Received
            </p>
            <h3 className="mt-2 font-serif text-[2rem] leading-tight text-[#171412]">
              Thank you for writing.
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3A332E]">
              {feedback}
            </p>
            {previewMode ? (
              <p className="mt-4 border-l-2 border-[#9E7B3B] pl-4 text-[13px] leading-[1.6] text-[#5F544B]">
                Preview mode note: Connect Jayalaxmi’s inbox by adding a single Formspree or
                Web3Forms URL to <code>NEXT_PUBLIC_FORM_ENDPOINT</code> in your environment settings.
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5E1924] underline underline-offset-4 cursor-pointer"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot field hidden from human visitors & screen readers */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#655A51] mb-1"
          >
            Full Name <span className="text-[#5E1924]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            className="editorial-input"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#655A51] mb-1"
          >
            Email Address <span className="text-[#5E1924]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@organisation.org"
            value={form.email}
            onChange={handleChange}
            className="editorial-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label
            htmlFor="organisation"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#655A51] mb-1"
          >
            Organisation / Publication
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            placeholder="Optional"
            value={form.organisation}
            onChange={handleChange}
            className="editorial-input"
          />
        </div>

        <div>
          <label
            htmlFor="inquiryType"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#655A51] mb-1"
          >
            Purpose of Inquiry
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleChange}
            className="editorial-input bg-transparent cursor-pointer"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#FAF7F1] text-[#171412]">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#655A51] mb-1"
        >
          Message <span className="text-[#5E1924]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Please share brief details about the event, publication, timeline or collaboration."
          value={form.message}
          onChange={handleChange}
          className="editorial-input resize-y min-h-[130px]"
        />
      </div>

      {status === "error" && feedback ? (
        <div
          role="alert"
          className="flex items-start gap-3 border-l-2 border-[#5E1924] bg-[#5E1924]/[0.05] px-4 py-3 text-[14px] text-[#5E1924]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#5E1924] px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF7F1] transition-colors hover:bg-[#3D1018] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? "Sending…" : "Send Inquiry"}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </button>

        <p className="text-[12.5px] leading-[1.55] text-[#655A51] max-w-[34ch]">
          Protected by spam filtering. Your details are used solely to respond to your inquiry and are never sold or shared.
        </p>
      </div>
    </form>
  );
}
